/** Clearly marked slot for photography/video that has not been supplied yet. */
export function Placeholder({ label, file, className = "", children }: { label: string; file: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`relative overflow-hidden border border-white/10 bg-carbon ${className}`}>
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgba(255,255,255,0.08),transparent_70%)]" />
      {children && <div className="absolute inset-x-0 bottom-12 top-0 flex items-center justify-center">{children}</div>}
      <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/60 px-4 py-3 backdrop-blur">
        <span className="mono text-[11px] uppercase tracking-[0.16em] text-soft">Placeholder · {label}</span>
        <span className="mono text-[11px] text-mute">{file}</span>
      </div>
    </div>
  );
}
