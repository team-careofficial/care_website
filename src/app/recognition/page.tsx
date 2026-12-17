import type { Metadata } from "next";
import { AwardsList, BuildNext, PageHero } from "@/components/Blocks";
import { StatTiles } from "@/components/Hud";
import { AWARDS } from "@/content/site";

const intl = AWARDS.filter((a) => a.scope === "International");
const stages = new Set(intl.map((a) => a.place.split(",").pop()!.trim())).size;
const medals = intl.filter((a) => ["gold", "silver", "bronze"].includes(a.tier)).length;
const golds = AWARDS.filter((a) => a.tier === "gold").length;

export const metadata: Metadata = { title: "Global Recognition", description: "National and international recognition earned by Team C.A.R.E., the project team led by QUBE's founders.", alternates: { canonical: "/recognition" } };

export default function Recognition() {
  return (
    <>
      <PageHero eyebrow="Global recognition" lines={["From Bangladesh", "to the world."]} intro="Medals and honours from Japan, Malaysia, Turkey, Taiwan and across Bangladesh, earned by Team C.A.R.E., the project team led by QUBE&apos;s founders." />
      <section className="py-24">
        <div className="wrap">
          <StatTiles
            className="mb-16"
            tiles={[
              { value: AWARDS.length, label: "Verified recognitions" },
              { value: stages, label: "International stages" },
              { value: medals, label: "International medals" },
              { value: golds, label: "National golds & championships" },
            ]}
          />
          <AwardsList />
        </div>
      </section>
      <BuildNext />
    </>
  );
}
