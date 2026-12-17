import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BuildNext, CareFrame, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { StatusBadge } from "@/components/StatusBadge";
import { CARE_GENERATIONS, VENTURES } from "@/content/site";
import { Generations } from "@/components/Generations";
import { SectionHead } from "@/components/SectionHead";

export const metadata: Metadata = { title: "Innovations", description: "Products and prototypes from QUBE Ventures, led by the C.A.R.E. smart wheelchair.", alternates: { canonical: "/innovations" } };

export default function Innovations() {
  const planned = VENTURES.filter((v) => v.slug !== "care");
  return (
    <>
      <PageHero eyebrow="Innovations" lines={["Products with", "a purpose."]} intro="What we have built, what we are building, and what is planned, each labelled for what it is." />
      <section className="py-24">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <StatusBadge status="Active" />
              <h2 className="mt-6 display text-3xl">C.A.R.E. Smart Wheelchair</h2>
              <p className="mt-4 text-lg text-soft">Intelligent assistive mobility. {CARE_GENERATIONS.length} generations built since 2025.</p>
              <Link href="/care" className="btn btn-primary mt-8">Explore C.A.R.E. →</Link>
            </div>
            <CareFrame className="lg:col-span-7" />
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 py-24">
        <div className="wrap">
          <SectionHead index="02" eyebrow="C.A.R.E. generations" lines={["Three generations", "of innovation."]} intro="Step through each version. Use the arrows or the markers." />
          <div className="mt-12"><Generations /></div>
        </div>
      </section>
      <section className="border-t border-white/10 py-24">
        <div className="wrap">
          <SectionHead index="03" eyebrow="On the roadmap" lines={["What comes next."]} className="mb-12" />
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {planned.map((v, i) => (
              <Reveal as="li" key={v.slug} delay={(i % 4) * 0.05}>
                <Link href={`/ventures/${v.slug}`} className="group grid grid-cols-12 items-center gap-4 py-6">
                  <Image src={v.logo} alt="" width={40} height={40} className="col-span-2 h-8 w-auto object-contain opacity-70 sm:col-span-1" />
                  <span className="col-span-10 h-card sm:col-span-4">{v.name}</span>
                  <span className="col-span-12 text-soft sm:col-span-5">{v.summary}</span>
                  <span className="col-span-12 sm:col-span-2 sm:text-right"><StatusBadge status={v.status} /></span>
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
