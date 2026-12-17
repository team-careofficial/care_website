import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, BuildNext } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { StatusBadge } from "@/components/StatusBadge";
import { VENTURES } from "@/content/site";
import { Ecosystem } from "@/components/Ecosystem";
import { SectionHead } from "@/components/SectionHead";

export const metadata: Metadata = { title: "Our Ventures", description: "The QUBE ecosystem: assistive technology, education, robotics, software, electronics, manufacturing, energy and social impact.", alternates: { canonical: "/ventures" } };

export default function Ventures() {
  return (
    <>
      <PageHero eyebrow="Our ventures" lines={["One vision.", "Multiple dimensions."]} intro="Ten ventures, each marked honestly: active, in development or planned." />
      <section className="border-b border-white/10 py-24">
        <div className="wrap">
          <SectionHead index="01" eyebrow="Interactive ecosystem" lines={["Explore the", "ecosystem."]} intro="Hover or tap a venture to see what it does and where it stands today." />
          <div className="mt-12"><Ecosystem /></div>
        </div>
      </section>
      <section className="py-24">
        <div className="wrap">
          <SectionHead index="02" eyebrow="Directory" lines={["All ventures."]} className="mb-12" />
          <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {VENTURES.map((v, i) => (
              <Reveal as="li" key={v.slug} delay={(i % 3) * 0.06} className="bg-black">
                <Link href={`/ventures/${v.slug}`} className="group relative flex h-full min-h-[320px] flex-col overflow-hidden p-6 transition-colors duration-500 hover:bg-graphite">
                  <div className="flex items-center justify-between">
                    <span className="mono text-mute">{String(i + 1).padStart(2, "0")}</span>
                    <StatusBadge status={v.status} />
                  </div>
                  <span className="absolute left-1/2 top-[44%] h-28 w-28 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-white/10 transition-all duration-700 group-hover:rotate-[135deg] group-hover:border-ice/60" />
                  <Image src={v.logo} alt="" width={120} height={120} className="relative mx-auto my-10 h-14 w-auto object-contain transition-transform duration-700 group-hover:scale-110" />
                  <p className="mt-auto display text-xl">{v.name}</p>
                  <p className="mt-2 text-[13px] text-mute">{v.summary}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <BuildNext />
    </>
  );
}
