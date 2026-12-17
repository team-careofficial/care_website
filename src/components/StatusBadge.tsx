import type { Status } from "@/content/site";

const STYLE: Record<string, string> = {
  Active: "bg-white text-black border-white",
  Demonstrated: "bg-white text-black border-white",
  "In development": "border-white/60 text-white",
  Planned: "border-white/25 text-mute",
};

export function StatusBadge({ status }: { status: Status | "Demonstrated" }) {
  return (
    <span className={`mono inline-flex items-center gap-2 border px-2.5 py-1 text-[10.5px] uppercase tracking-[0.14em] ${STYLE[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${status === "Planned" ? "bg-white/30" : status === "In development" ? "bg-white/70" : "bg-black"}`} />
      {status}
    </span>
  );
}
