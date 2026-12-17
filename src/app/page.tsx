import Image from "next/image";
import Link from "next/link";
import { Intro } from "@/components/Intro";
import { HeroVisual } from "@/components/HeroVisual";
import { LineReveal, Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { Ecosystem } from "@/components/Ecosystem";
import { FoundersCube } from "@/components/FoundersCube";
import { BangladeshOutline } from "@/components/BangladeshOutline";
import { AwardsList, BuildNext, CareFeatures, CareFrame, NewsGrid, ResearchGrid } from "@/components/Blocks";
import { AWARDS, IMPACT_COMMITMENTS, VENTURES } from "@/content/site";

const intlStages = new Set(AWARDS.filter((a) => a.scope === "International").map((a) => a.place.split(",").pop()!.trim())).size;

const intlMedals = AWARDS.filter((a) => a.scope === "International" && ["gold", "silver", "bronze"].includes(a.tier)).length;

export default function Home() {
  return (
    <>
      <Intro />

      {/* 01 — HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 sm:items-center sm:pb-0">
        <HeroVisual />
        <div className="wrap relative z-10">
          <Reveal className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="mono hidden text-mute sm:inline">23.8103° N · 90.4125° E</span>
            <span className="hidden h-px w-10 bg-white/30 sm:block" />
            <span className="eyebrow">QUBE Ventures Limited</span>
          </Reveal>
          <LineReveal as="h1" lines={["Engineering", "the future."]} delay={0.15} className="display mt-8 text-[clamp(52px,12.4vw,196px)]" />
          <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
            <Reveal delay={0.4} className="md:col-span-5">
              <p className="text-lg leading-relaxed text-soft sm:text-xl">
                Building technologies that empower people, transform industries, and shape the future of Bangladesh.
              </p>
            </Reveal>
            <Reveal delay={0.55} className="flex flex-wrap gap-3 md:col-span-6 md:col-start-7 md:justify-end">
              <Link href="/ventures" className="btn btn-primary">Explore our ventures <span aria-hidden>→</span></Link>
              <Link href="#vision" className="btn btn-ghost">Discover our vision</Link>
            </Reveal>
          </div>
        </div>
        <a href="#vision" aria-label="Scroll to vision" className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
          <span className="mono text-[10px] uppercase tracking-[0.3em] text-mute">Scroll</span>
          <span className="block h-10 w-px bg-white/70 [animation:scroll-cue_2.2s_ease-in-out_infinite]" />
        </a>
      </section>

      {/* 02 — VISION */}
      <section id="vision" className="relative border-t border-white/10 py-32 sm:py-44">
        <div className="wrap">
          <SectionHead index="02" eyebrow="Our vision" lines={["The future is", "ours to build."]} />
          <div className="mt-20 grid gap-16 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <p className="text-[clamp(24px,3vw,40px)] font-medium leading-[1.2] tracking-[-0.02em]">
                Bangladesh should not only consume the world&apos;s technology. <span className="text-mute">It should create it, manufacture it and export it.</span>
              </p>
            </Reveal>
            <div className="grid gap-10 sm:grid-cols-2 md:col-span-12 lg:grid-cols-5">
              {["Indigenous innovation", "Engineering", "Research", "Education", "Manufacturing"].map((t, i) => (
                <Reveal key={t} delay={i * 0.07} className="border-t border-white/20 pt-5">
                  <span className="mono text-mute">0{i + 1}</span>
                  <p className="mt-3 text-lg font-semibold">{t}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 — C.A.R.E. */}
      <section className="relative border-t border-white/10 bg-carbon py-32 sm:py-44">
        <div className="wrap">
          <SectionHead
            index="03"
            eyebrow="Flagship innovation · C.A.R.E."
            lines={["Redefining", "human mobility."]}
            intro="C.A.R.E. is QUBE's intelligent assistive mobility initiative: a smart wheelchair that responds to the person in it, built and refined over three generations."
          />
          <CareFrame className="mt-20" />
          <div className="mt-px">
            <CareFeatures />
          </div>
          <Reveal className="mt-12 flex flex-wrap gap-3">
            <Link href="/care" className="btn btn-primary">Explore C.A.R.E. <span aria-hidden>→</span></Link>
            <Link href="/ventures/care" className="btn btn-ghost">The venture</Link>
          </Reveal>
        </div>
      </section>

      {/* 04 — ECOSYSTEM */}
      <section className="relative border-t border-white/10 py-32 sm:py-44">
        <div className="wrap">
          <SectionHead
            index="04"
            eyebrow="The QUBE ecosystem"
            lines={["One vision.", "Multiple dimensions."]}
            intro={`${VENTURES.length} ventures across three axes: hardware, software and people. C.A.R.E. is active today; the rest are planned and marked as such.`}
          />
          <div className="mt-20">
            <Ecosystem />
          </div>
        </div>
      </section>

      {/* 05 — R&D */}
      <section className="relative border-t border-white/10 py-32 sm:py-44">
        <div className="wrap">
          <SectionHead index="05" eyebrow="Research & development" lines={["Innovation", "without limits."]} intro="Research, experiment, prototype, test in the real world, repeat. Eight areas we work in." />
          <div className="mt-20">
            <ResearchGrid />
          </div>
          <Reveal className="mt-10">
            <Link href="/research" className="link-underline text-sm font-semibold uppercase tracking-[0.14em]">Research & development →</Link>
          </Reveal>
        </div>
      </section>

      {/* 06 — RECOGNITION */}
      <section className="relative border-t border-white/10 bg-carbon py-32 sm:py-44">
        <div className="wrap">
          <SectionHead index="06" eyebrow="Global recognition" lines={["From Bangladesh", "to the world."]} />
          <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-3">
            {[
              { n: String(AWARDS.length), l: "Verified recognitions" },
              { n: String(intlStages), l: "International stages" },
              { n: String(intlMedals), l: "International medals" },
            ].map((s, i) => (
              <Reveal key={s.l} delay={i * 0.08} className="bg-carbon p-8">
                <p className="text-[clamp(56px,7vw,96px)] font-semibold leading-none tracking-[-0.05em]">{s.n}</p>
                <p className="eyebrow mt-4 !text-[10px]">{s.l}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-16">
            <AwardsList limit={6} />
          </div>
          <Reveal className="mt-10">
            <Link href="/recognition" className="link-underline text-sm font-semibold uppercase tracking-[0.14em]">All recognition →</Link>
          </Reveal>
        </div>
      </section>

      {/* 07 — MADE IN BANGLADESH */}
      <section className="relative overflow-hidden border-t border-white/10 py-32 sm:py-48">
        <div className="grid-bg absolute inset-0" />
        <BangladeshOutline className="pointer-events-none absolute right-[-30%] top-1/2 h-[85%] w-auto -translate-y-1/2 text-white/15 sm:right-[-6%] lg:right-[4%] lg:text-white/30" />
        <div className="wrap relative">
          <Reveal className="flex items-center gap-4">
            <span className="mono text-mute">07</span>
            <span className="h-px w-10 bg-white/30" />
            <span className="eyebrow">Made in Bangladesh</span>
          </Reveal>
          <LineReveal lines={["Built in Bangladesh.", "Built for the world."]} className="display mt-8 max-w-4xl text-[clamp(44px,7vw,108px)]" />
          <Reveal delay={0.2} className="mt-12 max-w-xl text-lg leading-relaxed text-soft">
            <p>
              We believe the next generation of global technology can emerge from Bangladesh. Our ambition is to develop local engineering capabilities, create meaningful products,
              empower young innovators, and bring technology education to underserved communities.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 08 — IMPACT */}
      <section className="relative border-t border-white/10 py-32 sm:py-44">
        <div className="wrap">
          <SectionHead index="08" eyebrow="Education & social impact" lines={["Empowering the", "next generation."]} />
          <div className="mt-20 grid gap-px bg-white/10 md:grid-cols-2">
            {VENTURES.filter((v) => v.slug === "care-academy" || v.slug === "care-foundation").map((v, i) => (
              <Reveal key={v.slug} delay={i * 0.1} className="bg-black">
                <Link href={`/ventures/${v.slug}`} className="group flex h-full flex-col p-8 transition-colors hover:bg-graphite sm:p-12">
                  <Image src={v.logo} alt="" width={80} height={80} className="h-14 w-auto self-start object-contain" />
                  <p className="mt-16 text-4xl font-semibold tracking-[-0.03em]">{v.name}</p>
                  <p className="mt-3 max-w-sm text-soft">{v.summary}</p>
                  <span className="mt-10 text-sm font-semibold uppercase tracking-[0.14em] text-mute group-hover:text-white">{v.status} · Learn more →</span>
                </Link>
              </Reveal>
            ))}
          </div>
          <ul className="mt-16 flex flex-wrap gap-2">
            {IMPACT_COMMITMENTS.map((c) => (
              <li key={c} className="border border-white/15 px-4 py-2 text-sm text-soft">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 09 — FOUNDERS */}
      <section className="relative border-t border-white/10 bg-carbon py-32 sm:py-44">
        <div className="wrap">
          <SectionHead index="09" eyebrow="Our founders" lines={["Three dimensions.", "One vision."]} intro="Three founders, like the three axes of a cube. Hover a name to see its axis; drag the cube to turn it." />
          <div className="mt-16">
            <FoundersCube />
          </div>
        </div>
      </section>

      {/* 10 — NEWSROOM */}
      <section className="relative border-t border-white/10 py-32 sm:py-44">
        <div className="wrap">
          <SectionHead index="10" eyebrow="Newsroom" lines={["Latest from QUBE."]} />
          <div className="mt-16">
            <NewsGrid limit={3} />
          </div>
          <Reveal className="mt-10">
            <Link href="/newsroom" className="link-underline text-sm font-semibold uppercase tracking-[0.14em]">All news →</Link>
          </Reveal>
        </div>
      </section>

      {/* 11 — CONTACT */}
      <BuildNext />
    </>
  );
}
