import type { Metadata } from "next";
import { AwardsList, BuildNext, PageHero } from "@/components/Blocks";

export const metadata: Metadata = { title: "Global Recognition", description: "National and international recognition earned by Team C.A.R.E., the project team led by QUBE's founders.", alternates: { canonical: "/recognition" } };

export default function Recognition() {
  return (
    <>
      <PageHero eyebrow="Global recognition" lines={["From Bangladesh", "to the world."]} intro="Medals and honours from Japan, Malaysia, Turkey, Taiwan and across Bangladesh, earned by Team C.A.R.E., the project team led by QUBE&apos;s founders." />
      <section className="py-24">
        <div className="wrap">
          <AwardsList />
        </div>
      </section>
      <BuildNext />
    </>
  );
}
