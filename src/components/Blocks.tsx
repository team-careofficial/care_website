import Image from "next/image";
import Link from "next/link";
import { AWARDS, CARE_FEATURES, CARE_GENERATIONS, MEDIA, NEWS, PATHWAYS, RESEARCH } from "@/content/site";
import { ClipReveal, LineReveal, Reveal, Scramble } from "./Reveal";
import { DiamondFrame } from "./Hud";
import { Placeholder } from "./Placeholder";
import { StatusBadge } from "./StatusBadge";

/* ---------- Page hero for inner pages ---------- */
export function PageHero({ eyebrow, lines, intro, children, visual }: { eyebrow: string; lines: string[]; intro?: string; children?: React.ReactNode; visual?: React.ReactNode }) {
  return (
    <section className="relative flex min-h-[78vh] items-end overflow-hidden border-b border-white/10 pb-16 pt-36">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
        <DiamondFrame size="46vmin" delay={0.2} />
        {visual && <div className="absolute inset-0 flex items-center justify-center">{visual}</div>}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      <div className="wrap relative">
        <div className="max-w-2xl">
          <Reveal className="flex items-center gap-3">
            <span className="h-px w-8 bg-ice/70" />
            <Scramble text={eyebrow} className="eyebrow !text-ice/80" />
          </Reveal>
          <LineReveal as="h1" lines={lines} className="display h-page mt-6" />
          {intro && (
            <Reveal delay={0.25} className="lead mt-7 max-w-xl">
              <p>{intro}</p>
            </Reveal>
          )}
          {children}
        </div>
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
        <div key={k} className="bg-black p-6 sm:p-8">
          <div className="mb-8 flex items-center justify-between">
            <p className="eyebrow">{k === "demonstrated" ? "Demonstrated today" : "Under development"}</p>
            <StatusBadge status={k === "demonstrated" ? "Demonstrated" : "In development"} />
          </div>
          <ul className="divide-y divide-white/10">
            {CARE_FEATURES[k].map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.06} className="py-4">
                <p className="h-card">{f.title}</p>
                <p className="mt-1 text-sm text-soft">{f.text}</p>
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
          <span className="display pointer-events-none absolute -right-2 -top-4 text-[96px] leading-none text-white/[0.05]">{g.tag}</span>
          <div className="flex items-center justify-between">
            <span className="mono text-mute">{g.year}</span>
            <StatusBadge status={g.status === "Demonstrated" ? "Demonstrated" : "In development"} />
          </div>
          <p className="display mt-12 text-[22px]">C.A.R.E. {g.tag}</p>
          <p className="eyebrow mt-2">{g.name}</p>
          <ul className="mt-6 space-y-2 text-sm text-soft">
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
        <Reveal as="li" key={r.title} delay={(i % 4) * 0.06} className="group relative min-h-[190px] overflow-hidden bg-black p-6 transition-colors duration-500 hover:bg-graphite">
          <span className="mono text-mute">R/{String(i + 1).padStart(2, "0")}</span>
          <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-ice transition-transform duration-700 group-hover:scale-x-100" />
          <p className="h-card mt-12">{r.title}</p>
          <p className="mt-2 text-[13px] text-mute transition-colors group-hover:text-soft">{r.text}</p>
          <span className="absolute right-6 top-6 h-2 w-2 border border-white/40 transition-all duration-500 group-hover:rotate-45 group-hover:border-ice group-hover:bg-ice" />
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
          <Reveal as="li" key={a.title} delay={(i % 5) * 0.05} className="group grid grid-cols-12 items-baseline gap-4 border-b border-white/10 py-5 transition-colors hover:bg-white/[0.02]">
            <span className="mono col-span-3 text-mute sm:col-span-1">{a.year || "—"}</span>
            <div className="col-span-9 sm:col-span-6">
              <p className="h-card !text-[15px] sm:!text-[16px]">{a.title}</p>
              <p className="mt-1 text-[13px] text-mute">{a.place}</p>
            </div>
            <p className="col-span-9 col-start-4 text-sm text-ice sm:col-span-3 sm:col-start-auto">{a.result}</p>
            <span className="mono col-span-12 text-[11px] uppercase tracking-[0.16em] text-mute sm:col-span-2 sm:text-right">{a.scope}</span>
          </Reveal>
        ))}
      </ul>
      <p className="mt-6 max-w-2xl text-[13px] text-mute">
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
          <Link href={`/newsroom/${n.slug}`} className="group flex h-full min-h-[250px] flex-col p-6 transition-colors hover:bg-graphite">
            <div className="flex items-center justify-between gap-4">
              <span className="eyebrow !text-[10px]">{n.category}</span>
              <span className="mono text-mute">{n.date}</span>
            </div>
            <p className="h-card mt-auto pt-12">{n.title}</p>
            <p className="mt-2 text-[13px] text-mute">{n.excerpt}</p>
            <span className="link-cta mt-6 text-soft transition-colors group-hover:text-ice">Read →</span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

/* ---------- Closing CTA ---------- */
export function BuildNext() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32">
      <div className="grid-bg absolute inset-0" />
      <div className="wrap relative">
        <Reveal className="flex items-center gap-4">
          <span className="h-px w-10 bg-white/40" />
          <Scramble text="Partnership & contact" className="eyebrow" />
        </Reveal>
        <LineReveal lines={["Let's build", "what's next."]} className="display h-page mt-6" />
        <ul className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PATHWAYS.map((p) => (
            <li key={p.key} className="bg-black">
              <Link href={`/contact?topic=${p.key}`} className="group flex h-full flex-col p-5 transition-colors hover:bg-white hover:text-black">
                <span className="text-sm font-semibold">{p.title}</span>
                <span className="mt-1 text-[13px] text-mute group-hover:text-black/60">{p.text}</span>
                <span className="mt-6 text-sm">→</span>
              </Link>
            </li>
          ))}
          <li className="bg-black">
            <Link href="/contact" className="flex h-full flex-col justify-end bg-white p-5 text-black">
              <span className="link-cta">Contact QUBE →</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
