import { LineReveal, Reveal, Scramble } from "./Reveal";

type Props = { index?: string; eyebrow: string; lines: string[]; intro?: string; className?: string };

export function SectionHead({ index, eyebrow, lines, intro, className = "" }: Props) {
  return (
    <header className={`grid gap-6 md:grid-cols-12 md:items-end ${className}`}>
      <div className="md:col-span-7">
        <Reveal className="flex items-center gap-3">
          {index && <span className="mono text-ice">{index}</span>}
          <span className="h-px w-8 bg-white/30" />
          <Scramble text={eyebrow} className="eyebrow" />
        </Reveal>
        <LineReveal lines={lines} className="display h-sec mt-5" />
      </div>
      {intro && (
        <Reveal delay={0.15} className="lead md:col-span-4 md:col-start-9">
          <p>{intro}</p>
        </Reveal>
      )}
    </header>
  );
}
