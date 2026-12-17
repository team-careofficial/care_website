"use client";
import { useState } from "react";
import { FOUNDERS } from "@/content/site";
import { Cube } from "./Cube";
import { Reveal } from "./Reveal";

type Axis = "X" | "Y" | "Z";

export function FoundersCube({ detailed = false }: { detailed?: boolean }) {
  const [active, setActive] = useState<Axis | null>(null);
  const labels = Object.fromEntries(FOUNDERS.map((f) => [f.axis, f.axisLabel])) as Record<Axis, string>;
  return (
    <div className="grid items-center gap-14 lg:grid-cols-12">
      <div className="flex justify-center lg:col-span-6">
        <Cube size={190} active={active} labels={labels} />
      </div>
      <ul className="grid gap-px bg-white/10 lg:col-span-6">
        {FOUNDERS.map((f, i) => (
          <Reveal as="li" key={f.name} delay={i * 0.08} className="bg-black">
            <div
              tabIndex={0}
              onMouseEnter={() => setActive(f.axis as Axis)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(f.axis as Axis)}
              onBlur={() => setActive(null)}
              className="group grid grid-cols-[auto_1fr] gap-6 p-6 outline-none transition-colors hover:bg-graphite focus-visible:bg-graphite sm:p-8"
            >
              <div className="relative flex h-24 w-20 items-center justify-center overflow-hidden border border-white/15 bg-carbon grayscale sm:h-32 sm:w-28">
                <div className="grid-bg absolute inset-0 opacity-80" />
                <span className="relative text-2xl font-semibold tracking-[-0.03em] text-white/70">{f.initials}</span>
                <span className="mono absolute bottom-1 text-[8px] uppercase tracking-[0.1em] text-mute">Portrait</span>
              </div>
              <div>
                <p className="mono text-mute">
                  AXIS {f.axis} · {f.axisLabel.toUpperCase()}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.02em]">{f.name}</p>
                <p className="eyebrow mt-1 !text-[10px]">{f.role}</p>
                {detailed && <p className="mt-4 max-w-md text-soft">{f.bio}</p>}
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
