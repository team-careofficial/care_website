import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, BuildNext } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { SITE } from "@/content/site";
import { BangladeshOutline } from "@/components/BangladeshOutline";
import { LineReveal, Scramble } from "@/components/Reveal";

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
      <section className="border-b border-white/10 py-24">
        <div className="wrap grid gap-16 lg:grid-cols-12 lg:items-center">
          <Reveal className="flex justify-center lg:col-span-5">
            <Image src="/brand/qube-mark.png" alt="The QUBE cube mark" width={271} height={300} className="glow-edge h-72 w-auto" />
          </Reveal>
          <div className="lg:col-span-7">
            <p className="eyebrow">The name</p>
            <p className="mt-6 text-[clamp(17px,1.9vw,23px)] leading-[1.5] text-soft">
              QUBE stands for three dimensions, three founders and one shared vision. Like the X, Y and Z axes of a cube, it stands for innovation that works in more than one direction at once.
            </p>
          </div>
        </div>
      </section>
      <section className="border-b border-white/10 py-24">
        <div className="wrap">
          <SectionHead index="01" eyebrow="Our vision" lines={["The future is", "ours to build."]} intro="A technology-driven Bangladesh, built through indigenous innovation, engineering, research, education and manufacturing." />
          <Reveal className="mt-12 max-w-3xl">
            <p className="text-[clamp(17px,1.9vw,23px)] leading-[1.5]">
              Bangladesh should not only consume the world&apos;s technology. <span className="text-mute">It should create it, manufacture it and export it.</span>
            </p>
          </Reveal>
          <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {["Indigenous innovation", "Engineering", "Research", "Education", "Manufacturing"].map((t, i) => (
              <Reveal key={t} delay={i * 0.07} className="group relative bg-black p-6">
                <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-ice transition-transform duration-700 group-hover:scale-x-100" />
                <span className="mono text-ice">0{i + 1}</span>
                <p className="h-card mt-8">{t}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-b border-white/10 py-24">
        <div className="wrap">
          <SectionHead index="02" eyebrow="Three axes" lines={["How we think."]} />
          <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
            {AXES.map((a, i) => (
              <Reveal key={a.k} delay={i * 0.08} className="bg-black p-10">
                <p className="display text-[64px] leading-none text-white/10">{a.k}</p>
                <p className="mt-6 text-2xl font-semibold">{a.t}</p>
                <p className="mt-2 text-soft">{a.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-b border-white/10 py-24">
        <div className="wrap">
          <SectionHead index="03" eyebrow="Mission" lines={["What we are here to do."]} />
          <ol className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {[
              "Develop meaningful technologies that improve human lives.",
              "Manufacture innovative products in Bangladesh.",
              "Make technology education accessible to everyone.",
              "Build solutions for people the market often forgets.",
            ].map((m, i) => (
              <Reveal as="li" key={m} delay={i * 0.06} className="grid grid-cols-12 gap-4 py-8">
                <span className="mono col-span-2 text-mute sm:col-span-1">0{i + 1}</span>
                <p className="col-span-10 text-lg font-medium">{m}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="relative overflow-hidden border-b border-white/10 py-28">
        <div className="grid-bg absolute inset-0" />
        <BangladeshOutline className="pointer-events-none absolute right-[-25%] top-1/2 h-[85%] w-auto -translate-y-1/2 text-ice/25 sm:right-[6%]" />
        <div className="wrap relative">
          <Scramble text="04 · Made in Bangladesh" className="eyebrow" />
          <LineReveal lines={["Built in Bangladesh.", "Built for the world."]} className="display h-sec mt-5 max-w-2xl" />
          <Reveal delay={0.15} className="lead mt-6 max-w-lg">
            <p>We believe the next generation of global technology can emerge from Bangladesh. Our ambition is to develop local engineering capabilities, create meaningful products, empower young innovators, and bring technology education to underserved communities.</p>
          </Reveal>
          <p className="mono mt-10 text-mute">23.8103° N · 90.4125° E — DHAKA</p>
        </div>
      </section>
      <BuildNext />
    </>
  );
}
