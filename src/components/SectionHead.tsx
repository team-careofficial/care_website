import { LineReveal, Reveal } from "./Reveal";

type Props = { index?: string; eyebrow: string; lines: string[]; intro?: string; className?: string };

export function SectionHead({ index, eyebrow, lines, intro, className = "" }: Props) {
  return (
    <header className={`grid gap-8 md:grid-cols-12 ${className}`}>
      <Reveal className="md:col-span-12 flex items-center gap-4">
        {index && <span className="mono text-mute">{index}</span>}
        <span className="h-px w-10 bg-white/30" />
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <LineReveal lines={lines} className="display md:col-span-9 text-[clamp(40px,7vw,104px)]" />
      {intro && (
        <Reveal delay={0.2} className="md:col-span-5 md:col-start-8 text-lg leading-relaxed text-soft">
          <p>{intro}</p>
        </Reveal>
      )}
    </header>
  );
}
