import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { PATHWAYS } from "@/content/site";

export const metadata: Metadata = { title: "Partnerships", description: "Partner with QUBE Ventures: investors, research collaborators, institutions, schools, manufacturers and media.", alternates: { canonical: "/partnerships" } };

export default function Partnerships() {
  return (
    <>
      <PageHero eyebrow="Partnerships" lines={["Let's build", "what's next."]} intro="Choose the path that fits you. Each one goes straight to the founders." />
      <section className="py-24">
        <div className="wrap">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {PATHWAYS.map((p, i) => (
              <Reveal as="li" key={p.key} delay={i * 0.04}>
                <Link href={`/contact?topic=${p.key}`} className="group grid grid-cols-12 items-center gap-4 py-8 transition-colors hover:bg-white/[0.03]">
                  <span className="mono col-span-2 text-mute sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="col-span-10 text-3xl font-semibold tracking-[-0.03em] sm:col-span-5 sm:text-4xl">{p.title}</span>
                  <span className="col-span-10 col-start-3 text-soft sm:col-span-5 sm:col-start-auto">{p.text}</span>
                  <span className="hidden text-right text-2xl transition-transform group-hover:translate-x-2 sm:col-span-1 sm:block">→</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
