import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BuildNext, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { StatusBadge } from "@/components/StatusBadge";
import { IMPACT_COMMITMENTS, VENTURES } from "@/content/site";

export const metadata: Metadata = { title: "Social Impact", description: "Robotics education, STEM mentorship and technology for people with disabilities: QUBE's commitments through Care Academy and Care Foundation.", alternates: { canonical: "/impact" } };

export default function Impact() {
  const arms = VENTURES.filter((v) => v.slug === "care-academy" || v.slug === "care-foundation");
  return (
    <>
      <PageHero eyebrow="Education & social impact" lines={["Empowering the", "next generation."]} intro="Technology only matters if people can reach it. These are our commitments. We will publish impact numbers once they are measured and verified." />
      <section className="py-24">
        <div className="wrap grid gap-px bg-white/10 md:grid-cols-2">
          {arms.map((v) => (
            <Reveal key={v.slug} className="bg-black p-10 sm:p-14">
              <div className="flex items-center justify-between">
                <Image src={v.logo} alt="" width={80} height={80} className="h-14 w-auto object-contain" />
                <StatusBadge status={v.status} />
              </div>
              <h2 className="mt-14 text-4xl font-semibold tracking-[-0.03em]">{v.name}</h2>
              {v.body.map((p) => (
                <p key={p} className="mt-4 text-soft">{p}</p>
              ))}
              <Link href={`/ventures/${v.slug}`} className="link-underline mt-8 inline-block text-sm font-semibold uppercase tracking-[0.14em]">Learn more →</Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="border-t border-white/10 py-24">
        <div className="wrap">
          <p className="eyebrow mb-10">Our commitments</p>
          <ol className="divide-y divide-white/10 border-y border-white/10">
            {IMPACT_COMMITMENTS.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 0.04} className="grid grid-cols-12 py-6">
                <span className="mono col-span-2 text-mute sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="col-span-10 text-2xl font-medium tracking-[-0.02em]">{c}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <BuildNext />
    </>
  );
}
