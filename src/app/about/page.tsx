import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, BuildNext } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "About QUBE", description: "Three dimensions, three founders, one shared vision. The story and mission of QUBE Ventures Limited.", alternates: { canonical: "/about" } };

const AXES = [
  { k: "X", t: "Engineering", d: "Hardware, electronics and the machines we build." },
  { k: "Y", t: "Intelligence", d: "Software, AI and the systems that make hardware useful." },
  { k: "Z", t: "People", d: "Education, accessibility and the communities we build for." },
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About QUBE" lines={["Three dimensions.", "One vision."]} intro={SITE.description} />
      <section className="border-b border-white/10 py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12 lg:items-center">
          <Reveal className="flex justify-center lg:col-span-5">
            <Image src="/brand/qube-mark.png" alt="The QUBE cube mark" width={271} height={300} className="glow-edge h-72 w-auto" />
          </Reveal>
          <div className="lg:col-span-7">
            <p className="eyebrow">The name</p>
            <p className="mt-6 text-[clamp(24px,2.8vw,38px)] font-medium leading-[1.25] tracking-[-0.02em]">
              QUBE stands for three dimensions, three founders and one shared vision. Like the X, Y and Z axes of a cube, it stands for innovation that works in more than one direction at once.
            </p>
          </div>
        </div>
      </section>
      <section className="border-b border-white/10 py-32">
        <div className="wrap">
          <SectionHead eyebrow="Three axes" lines={["How we think."]} />
          <div className="mt-16 grid gap-px bg-white/10 md:grid-cols-3">
            {AXES.map((a, i) => (
              <Reveal key={a.k} delay={i * 0.08} className="bg-black p-10">
                <p className="text-[120px] font-bold leading-none tracking-[-0.06em] text-white/10">{a.k}</p>
                <p className="mt-6 text-2xl font-semibold">{a.t}</p>
                <p className="mt-2 text-soft">{a.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-b border-white/10 py-32">
        <div className="wrap">
          <SectionHead eyebrow="Mission" lines={["What we are here to do."]} />
          <ol className="mt-16 divide-y divide-white/10 border-y border-white/10">
            {[
              "Develop meaningful technologies that improve human lives.",
              "Manufacture innovative products in Bangladesh.",
              "Make technology education accessible to everyone.",
              "Build solutions for people the market often forgets.",
            ].map((m, i) => (
              <Reveal as="li" key={m} delay={i * 0.06} className="grid grid-cols-12 gap-4 py-8">
                <span className="mono col-span-2 text-mute sm:col-span-1">0{i + 1}</span>
                <p className="col-span-10 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">{m}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <BuildNext />
    </>
  );
}
