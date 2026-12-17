import Image from "next/image";
import Link from "next/link";
import { HeroVisual } from "@/components/HeroVisual";
import { LineReveal, Reveal, Scramble } from "@/components/Reveal";
import { StatTiles } from "@/components/Hud";
import { HomeDeck } from "@/components/HomeDeck";
import { BangladeshOutline } from "@/components/BangladeshOutline";
import { BuildNext } from "@/components/Blocks";
import { AWARDS, CARE_GENERATIONS, FOUNDERS, VENTURES } from "@/content/site";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pb-16 pt-28 text-center">
        <HeroVisual />
        <div className="wrap relative z-10 flex flex-col items-center">
          <Reveal>
            <Scramble text="QUBE Ventures Limited · Bangladesh" className="eyebrow !text-ice/80" />
          </Reveal>
          <LineReveal as="h1" lines={["Engineering", "the future."]} delay={0.1} className="display h-hero mt-6" />
          <Reveal delay={0.35} className="lead mx-auto mt-6 max-w-lg">
            <p>Building technologies that empower people, transform industries, and shape the future of Bangladesh.</p>
          </Reveal>
          <Reveal delay={0.5} className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/ventures" className="btn btn-primary">Explore our ventures <span aria-hidden>→</span></Link>
            <Link href="/about" className="btn btn-ghost">Discover our vision</Link>
          </Reveal>
        </div>
        <div className="wrap relative z-10 mt-12 w-full">
          <StatTiles
            tiles={[
              { value: VENTURES.length, label: "Ventures in the ecosystem" },
              { value: FOUNDERS.length, label: "Founders · X, Y, Z" },
              { value: CARE_GENERATIONS.length, label: "Generations of C.A.R.E." },
              { value: AWARDS.length, label: "Verified recognitions" },
            ]}
          />
        </div>
        <span className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex" aria-hidden="true">
          <span className="mono text-[9px] uppercase tracking-[0.3em] text-mute">Scroll</span>
          <span className="block h-8 w-px bg-ice/80 [animation:scroll-cue_2.2s_ease-in-out_infinite]" />
        </span>
      </section>

      {/* FLAGSHIP TEASER */}
      <section className="relative overflow-hidden border-t border-white/10 py-24 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal className="flex items-center gap-3">
              <span className="mono text-ice">FLAGSHIP</span>
              <span className="h-px w-8 bg-white/30" />
              <Scramble text="C.A.R.E. · Assistive mobility" className="eyebrow" />
            </Reveal>
            <LineReveal lines={["Redefining", "human mobility."]} className="display h-sec mt-5" />
            <Reveal delay={0.15} className="lead mt-5 max-w-md">
              <p>A smart wheelchair driven by head movement, built and refined over three generations, now gaining intelligent safety and guardian monitoring.</p>
            </Reveal>
            <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-3">
              <Link href="/care" className="btn btn-primary">Explore C.A.R.E. →</Link>
              <Link href="/innovations" className="btn btn-ghost">See the generations</Link>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative flex h-[340px] items-center justify-center lg:col-span-6">
            <span className="absolute h-60 w-60 rotate-45 border border-ice/60 glow-line" />
            <span className="absolute h-80 w-80 rotate-45 border border-white/10" />
            <Image src="/brand/ventures/care.png" alt="C.A.R.E. mark" width={160} height={160} className="relative h-28 w-auto glow-edge [animation:float-y_6s_ease-in-out_infinite]" />
          </Reveal>
        </div>
      </section>

      <HomeDeck />

      {/* MANIFESTO */}
      <section className="relative overflow-hidden border-t border-white/10 py-24 sm:py-24">
        <div className="grid-bg absolute inset-0" />
        <BangladeshOutline className="pointer-events-none absolute right-[-20%] top-1/2 h-[80%] w-auto -translate-y-1/2 text-ice/20 sm:right-[6%]" />
        <div className="wrap relative">
          <Scramble text="Made in Bangladesh" className="eyebrow" />
          <LineReveal lines={["Built in Bangladesh.", "Built for the world."]} className="display h-sec mt-5 max-w-2xl" />
          <Reveal delay={0.15} className="lead mt-6 max-w-lg">
            <p>The next generation of global technology can emerge from Bangladesh. We are here to help build it.</p>
          </Reveal>
        </div>
      </section>

      <BuildNext />
    </>
  );
}
