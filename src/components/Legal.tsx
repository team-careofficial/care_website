import { PageHero } from "./Blocks";

export function Legal({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" lines={[title]} intro={`Last updated ${updated}.`} />
      <section className="py-24">
        <div className="wrap max-w-3xl space-y-14">
          {sections.map((s, i) => (
            <div key={s.h}>
              <h2 className="flex gap-4 text-2xl font-semibold tracking-[-0.02em]">
                <span className="mono pt-1.5 text-mute">{String(i + 1).padStart(2, "0")}</span>
                {s.h}
              </h2>
              {s.p.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-soft">{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
