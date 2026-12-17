import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, BuildNext } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { StatusBadge } from "@/components/StatusBadge";
import { VENTURES } from "@/content/site";

export const metadata: Metadata = { title: "Our Ventures", description: "The QUBE ecosystem: assistive technology, education, robotics, software, electronics, manufacturing, energy and social impact.", alternates: { canonical: "/ventures" } };

export default function Ventures() {
  return (
    <>
      <PageHero eyebrow="Our ventures" lines={["One vision.", "Multiple dimensions."]} intro="Ten ventures, each marked honestly: active, in development or planned." />
      <section className="py-24">
        <div className="wrap">
          <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {VENTURES.map((v, i) => (
              <Reveal as="li" key={v.slug} delay={(i % 3) * 0.06} className="bg-black">
                <Link href={`/ventures/${v.slug}`} className="group relative flex h-full min-h-[380px] flex-col p-8 transition-colors duration-500 hover:bg-graphite">
                  <div className="flex items-center justify-between">
                    <span className="mono text-mute">{String(i + 1).padStart(2, "0")}</span>
                    <StatusBadge status={v.status} />
                  </div>
                  <Image src={v.logo} alt="" width={120} height={120} className="mx-auto my-12 h-20 w-auto object-contain transition-transform duration-700 group-hover:scale-110" />
                  <p className="mt-auto text-3xl font-semibold tracking-[-0.03em]">{v.name}</p>
                  <p className="mt-2 text-sm text-mute">{v.summary}</p>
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
