import type { Metadata } from "next";
import Link from "next/link";
import { BuildNext, CareFeatures, CareFrame } from "@/components/Blocks";
import { Generations } from "@/components/Generations";
import { DiamondFrame } from "@/components/Hud";
import { LineReveal, Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "C.A.R.E. — Intelligent Assistive Mobility",
  description: "C.A.R.E. (Controlled Assistive Responsive Equipment) is QUBE's flagship smart wheelchair, with head-gesture control and intelligent safety in development.",
  alternates: { canonical: "/care" },
};

const productLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "C.A.R.E. Smart Wheelchair",
  brand: { "@type": "Brand", name: "QUBE Ventures" },
  description: "An assistive smart wheelchair with head-gesture controlled mobility, under continued research and development.",
};

export default function Care() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-[60vh]"><DiamondFrame size="40vmin" /></div>
        <div className="wrap relative text-center">
          <Reveal><p className="eyebrow">Controlled Assistive Responsive Equipment</p></Reveal>
          <LineReveal as="h1" lines={["C.A.R.E."]} className="display mt-6 text-[clamp(44px,9vw,112px)] text-glow" />
          <Reveal delay={0.2} className="lead mx-auto mt-6 max-w-xl">
            <p>Redefining human mobility. A wheelchair that responds to the person in it.</p>
          </Reveal>
        </div>
        <div className="wrap relative mt-12">
          <CareFrame />
        </div>
      </section>

      <section className="border-t border-white/10 py-24">
        <div className="wrap">
          <SectionHead eyebrow="Capabilities" lines={["What it does today.", "What comes next."]} intro="We keep a clear line between features we have demonstrated and features still in development." />
          <div className="mt-12"><CareFeatures /></div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-carbon py-24">
        <div className="wrap">
          <SectionHead eyebrow="Generations" lines={["Three generations", "of innovation."]} />
          <div className="mt-12"><Generations /></div>
        </div>
      </section>

      <section className="border-t border-white/10 py-24">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead eyebrow="Human-centred engineering" lines={["Built around", "a person."]} />
          </div>
          <div className="space-y-6 lead lg:col-span-5 lg:col-start-8 lg:pt-24">
            <Reveal><p>C.A.R.E. began in 2025 after the team saw the everyday mobility struggles of a paralysed family member. Every design decision since has started from that person.</p></Reveal>
            <Reveal><p>Research continues on autonomy, AI accuracy and real-world use, along with long-term work on brain-signal control.</p></Reveal>
            <Reveal>
              <div className="flex flex-wrap gap-3 pt-4">
                <Link href="/contact?topic=research" className="btn btn-primary">Collaborate on C.A.R.E. →</Link>
                <Link href="/recognition" className="btn btn-ghost">Recognition</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <BuildNext />
    </>
  );
}
