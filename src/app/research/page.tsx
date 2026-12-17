import type { Metadata } from "next";
import { BuildNext, PageHero, ResearchGrid } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { PROCESS } from "@/content/site";

export const metadata: Metadata = { title: "Research & Development", description: "QUBE's research areas, from assistive technology and AI to embedded systems and smart manufacturing.", alternates: { canonical: "/research" } };

export default function Research() {
  return (
    <>
      <PageHero eyebrow="Research & development" lines={["Innovation", "without limits."]} intro="We research by building. Ideas become prototypes on the bench, prototypes go to competitions and to users, and what we learn goes into the next generation." />
      <section className="py-24">
        <div className="wrap">
          <ResearchGrid />
        </div>
      </section>
      <section className="border-t border-white/10 py-32">
        <div className="wrap">
          <SectionHead eyebrow="Method" lines={["How we work."]} />
          <ol className="mt-16 grid gap-px bg-white/10 md:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 0.08} className="relative bg-black p-8">
                <span className="mono text-mute">STEP {String(i + 1).padStart(2, "0")}</span>
                <p className="mt-16 text-3xl font-semibold tracking-[-0.03em]">{p.step}</p>
                <p className="mt-3 text-soft">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <BuildNext />
    </>
  );
}
