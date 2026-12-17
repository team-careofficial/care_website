import Image from "next/image";
import Link from "next/link";
import { AWARDS, CARE_FEATURES, CARE_GENERATIONS, MEDIA, NEWS, PATHWAYS, RESEARCH } from "@/content/site";
import { ClipReveal, LineReveal, Reveal } from "./Reveal";
import { Placeholder } from "./Placeholder";
import { StatusBadge } from "./StatusBadge";

/* ---------- Page hero for inner pages ---------- */
export function PageHero({ eyebrow, lines, intro, children }: { eyebrow: string; lines: string[]; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 pb-20 pt-44 sm:pt-52">
      <div className="grid-bg absolute inset-0" />
      <div className="wrap relative">
        <Reveal className="flex items-center gap-4">
          <span className="h-px w-10 bg-white/40" />
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <LineReveal as="h1" lines={lines} className="display mt-8 text-[clamp(44px,8.4vw,128px)]" />
        {intro && (
          <Reveal delay={0.25} className="mt-10 max-w-2xl text-lg leading-relaxed text-soft sm:text-xl">
            <p>{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

/* ---------- C.A.R.E. product frame ---------- */
export function CareFrame({ className = "" }: { className?: string }) {
  return (
    <ClipReveal className={className}>
      {MEDIA.careVideo ? (
        <video className="aspect-[16/9] w-full object-cover" src={MEDIA.careVideo} autoPlay muted loop playsInline />
      ) : MEDIA.careImage ? (
        <Image src={MEDIA.careImage} alt="The C.A.R.E. smart wheelchair" width={1920} height={1080} className="aspect-[16/9] w-full object-cover" />
      ) : (
        <Placeholder label="C.A.R.E. product photography" file="/public/media/care-hero.jpg" className="aspect-[4/3] w-full sm:aspect-[16/9]">
          <Image src="/brand/care-logo-white.png" alt="C.A.R.E." width={1200} height={495} className="w-[min(420px,60%)] opacity-90" />
        </Placeholder>
      )}
    </ClipReveal>
  );
}

export function CareFeatures() {
  return (
    <div className="grid gap-px bg-white/10 md:grid-cols-2">
      {(["demonstrated", "development"] as const).map((k) => (
        <div key={k} className="bg-black p-8 sm:p-10">
          <div className="mb-8 flex items-center justify-between">
            <p className="eyebrow">{k === "demonstrated" ? "Demonstrated today" : "Under development"}</p>
            <StatusBadge status={k === "demonstrated" ? "Demonstrated" : "In development"} />
          </div>
          <ul className="divide-y divide-white/10">
            {CARE_FEATURES[k].map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.06} className="py-5">
                <p className="text-xl font-semibold tracking-[-0.02em]">{f.title}</p>
                <p className="mt-1 text-soft">{f.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function CareGenerations() {
  return (
    <div className="grid gap-px bg-white/10 md:grid-cols-3">
      {CARE_GENERATIONS.map((g, i) => (
        <Reveal key={g.tag} delay={i * 0.1} className="relative overflow-hidden bg-black p-8 sm:p-10">
          <span className="pointer-events-none absolute -right-4 -top-8 text-[160px] font-bold leading-none tracking-[-0.05em] text-white/[0.05]">{g.tag}</span>
          <div className="flex items-center justify-between">
            <span className="mono text-mute">{g.year}</span>
            <StatusBadge status={g.status === "Demonstrated" ? "Demonstrated" : "In development"} />
          </div>
          <p className="mt-16 text-3xl font-semibold tracking-[-0.03em]">C.A.R.E. {g.tag}</p>
          <p className="eyebrow mt-2">{g.name}</p>
          <ul className="mt-8 space-y-2 text-soft">
            {g.points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span className="h-px w-4 bg-white/40" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Research ---------- */
export function ResearchGrid() {
  return (
    <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {RESEARCH.map((r, i) => (
        <Reveal as="li" key={r.title} delay={(i % 4) * 0.06} className="group relative min-h-[220px] bg-black p-7 transition-colors duration-500 hover:bg-graphite">
          <span className="mono text-mute">R/{String(i + 1).padStart(2, "0")}</span>
          <p className="mt-14 text-2xl font-semibold leading-tight tracking-[-0.02em]">{r.title}</p>
          <p className="mt-3 text-sm text-mute transition-colors group-hover:text-soft">{r.text}</p>
          <span className="absolute right-6 top-6 h-2 w-2 border border-white/40 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white" />
        </Reveal>
      ))}
    </ul>
  );
}

/* ---------- Recognition ---------- */
export function AwardsList({ limit }: { limit?: number }) {
  const list = limit ? AWARDS.slice(0, limit) : AWARDS;
  return (
    <div>
      <ul className="border-t border-white/10">
        {list.map((a, i) => (
          <Reveal as="li" key={a.title} delay={(i % 5) * 0.05} className="group grid grid-cols-12 items-baseline gap-4 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.02] sm:py-8">
            <span className="mono col-span-3 text-mute sm:col-span-1">{a.year || "—"}</span>
            <div className="col-span-9 sm:col-span-6">
              <p className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{a.title}</p>
              <p className="mt-1 text-sm text-mute">{a.place}</p>
            </div>
            <p className="col-span-9 col-start-4 text-soft sm:col-span-3 sm:col-start-auto">{a.result}</p>
            <span className="mono col-span-12 text-[11px] uppercase tracking-[0.16em] text-mute sm:col-span-2 sm:text-right">{a.scope}</span>
          </Reveal>
        ))}
      </ul>
      <p className="mt-6 max-w-2xl text-sm text-mute">
        Achievements of Team C.A.R.E., the project team led by QUBE&apos;s founders. They are not corporate awards of QUBE Ventures Limited.
      </p>
    </div>
  );
}

/* ---------- News ---------- */
export function NewsGrid({ limit }: { limit?: number }) {
  const list = limit ? NEWS.slice(0, limit) : NEWS;
  return (
    <ul className="grid gap-px bg-white/10 md:grid-cols-3">
      {list.map((n, i) => (
        <Reveal as="li" key={n.slug} delay={(i % 3) * 0.08} className="bg-black">
          <Link href={`/newsroom/${n.slug}`} className="group flex h-full min-h-[300px] flex-col p-8 transition-colors hover:bg-graphite">
            <div className="flex items-center justify-between gap-4">
              <span className="eyebrow !text-[10px]">{n.category}</span>
              <span className="mono text-mute">{n.date}</span>
            </div>
            <p className="mt-auto pt-16 text-2xl font-semibold leading-tight tracking-[-0.02em]">{n.title}</p>
            <p className="mt-3 text-sm text-mute">{n.excerpt}</p>
            <span className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-soft transition-colors group-hover:text-white">Read →</span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

/* ---------- Closing CTA ---------- */
export function BuildNext() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 py-32 sm:py-44">
      <div className="grid-bg absolute inset-0" />
      <div className="wrap relative">
        <Reveal className="flex items-center gap-4">
          <span className="h-px w-10 bg-white/40" />
          <span className="eyebrow">Partnership & contact</span>
        </Reveal>
        <LineReveal lines={["Let's build", "what's next."]} className="display mt-8 text-[clamp(48px,9vw,140px)]" />
        <ul className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PATHWAYS.map((p) => (
            <li key={p.key} className="bg-black">
              <Link href={`/contact?topic=${p.key}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-white hover:text-black">
                <span className="font-semibold">{p.title}</span>
                <span className="mt-2 text-sm text-mute group-hover:text-black/60">{p.text}</span>
                <span className="mt-6 text-sm">→</span>
              </Link>
            </li>
          ))}
          <li className="bg-black">
            <Link href="/contact" className="flex h-full flex-col justify-end bg-white p-6 text-black">
              <span className="text-sm font-semibold uppercase tracking-[0.14em]">Contact QUBE →</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
