import type { Metadata } from "next";
import { BuildNext, NewsGrid, PageHero } from "@/components/Blocks";

export const metadata: Metadata = { title: "Newsroom", description: "Announcements, product updates, research milestones and achievements from QUBE Ventures.", alternates: { canonical: "/newsroom" } };

export default function Newsroom() {
  return (
    <>
      <PageHero eyebrow="Newsroom" lines={["News from", "QUBE."]} intro="Company announcements, research milestones, competition results and educational initiatives." />
      <section className="py-24">
        <div className="wrap"><NewsGrid /></div>
      </section>
      <BuildNext />
    </>
  );
}
