import bd from "@/content/bd.json";

export function BangladeshOutline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${bd.w} ${bd.h}`} className={className} role="img" aria-label="Outline map of Bangladesh">
      <path d={bd.d} fill="none" stroke="currentColor" strokeWidth={1.2} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      <g transform={`translate(${bd.dhaka[0]} ${bd.dhaka[1]})`}>
        <circle r={4} fill="currentColor" />
        <circle r={14} fill="none" stroke="currentColor" strokeOpacity={0.4} />
        <line x1={18} y1={0} x2={120} y2={0} stroke="currentColor" strokeOpacity={0.5} />
      </g>
    </svg>
  );
}
