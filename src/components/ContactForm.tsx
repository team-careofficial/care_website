"use client";
import { useState } from "react";
import { PATHWAYS } from "@/content/site";

type State = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

export function ContactForm({ initialTopic = "general" }: { initialTopic?: string }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.name?.trim()) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email || "")) errs.email = "Please enter a valid email address.";
    if ((data.message || "").trim().length < 10) errs.message = "Please write at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(json.message || "Something went wrong. Please try again.");
      setState({ kind: "ok", msg: "Thank you. Your message has been sent." });
      e.currentTarget?.reset();
    } catch (err) {
      setState({ kind: "error", msg: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  const field = "w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 text-lg text-white placeholder:text-white/30 focus:border-white focus:outline-none focus:ring-0";
  const label = "eyebrow block !text-[10px]";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8">
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className={label}>Name</span>
          <input name="name" autoComplete="name" maxLength={120} className={field} aria-invalid={!!errors.name} />
          {errors.name && <span className="text-sm text-white/70">{errors.name}</span>}
        </label>
        <label className="grid gap-2">
          <span className={label}>Email</span>
          <input name="email" type="email" autoComplete="email" maxLength={200} className={field} aria-invalid={!!errors.email} />
          {errors.email && <span className="text-sm text-white/70">{errors.email}</span>}
        </label>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className={label}>Inquiry type</span>
          <select name="topic" defaultValue={initialTopic} className={`${field} [&>option]:bg-black`}>
            {PATHWAYS.map((p) => (
              <option key={p.key} value={p.key}>
                {p.title}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2">
          <span className={label}>Organisation (optional)</span>
          <input name="organisation" maxLength={160} className={field} />
        </label>
      </div>
      <label className="grid gap-2">
        <span className={label}>Message</span>
        <textarea name="message" rows={5} maxLength={4000} className={`${field} resize-y`} aria-invalid={!!errors.message} />
        {errors.message && <span className="text-sm text-white/70">{errors.message}</span>}
      </label>
      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" disabled={state.kind === "sending"} className="btn btn-primary disabled:opacity-50">
          {state.kind === "sending" ? "Sending…" : "Send message"} <span aria-hidden>→</span>
        </button>
        <p role="status" className="text-sm text-soft">
          {state.msg}
        </p>
      </div>
    </form>
  );
}
