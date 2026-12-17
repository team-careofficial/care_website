import type { Metadata } from "next";
import { BuildNext, PageHero } from "@/components/Blocks";
import { FoundersCube } from "@/components/FoundersCube";

export const metadata: Metadata = { title: "Our Founders", description: "Md. Shafayet Biswas, Debojit Saha Jit and Sabit Islam Efty, the three co-founders of QUBE Ventures Limited.", alternates: { canonical: "/founders" } };

export default function Founders() {
  return (
    <>
      <PageHero eyebrow="Our founders" lines={["Three dimensions.", "One vision."]} intro="Hardware, software and connectivity: three founders, three axes of one cube." />
      <section className="py-24">
        <div className="wrap">
          <FoundersCube detailed />
        </div>
      </section>
      <BuildNext />
    </>
  );
}
