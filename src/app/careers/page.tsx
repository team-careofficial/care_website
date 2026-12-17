import type { Metadata } from "next";
import Link from "next/link";
import { BuildNext, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { CAREER_AREAS } from "@/content/site";

export const metadata: Metadata = { title: "Careers", description: "Build the future of technology in Bangladesh with QUBE Ventures.", alternates: { canonical: "/careers" } };

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" lines={["Build with us."]} intro="There are no open positions right now. We are always glad to hear from engineers, designers and educators who want to build technology in Bangladesh." />
      <section className="py-24">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-8">Areas we expect to grow</p>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {CAREER_AREAS.map((a, i) => (
                <Reveal as="li" key={a} delay={i * 0.05} className="flex items-center justify-between py-6">
                  <span className="text-2xl font-medium tracking-[-0.02em]">{a}</span>
                  <span className="mono text-mute">0{i + 1}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal className="self-start border border-white/15 p-10 lg:col-span-5 lg:col-start-8">
            <p className="text-3xl font-semibold tracking-[-0.03em]">Register your interest</p>
            <p className="mt-4 text-soft">Tell us who you are and what you want to build. We will reach out when a role opens.</p>
            <Link href="/contact?topic=general" className="btn btn-primary mt-8">Get in touch →</Link>
          </Reveal>
        </div>
      </section>
      <BuildNext />
    </>
  );
}
