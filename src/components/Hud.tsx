"use client";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Rotated square outline that draws in with a soft ice glow — the reel's signature frame. */
export function DiamondFrame({ size = "60vmin", className = "", delay = 0 }: { size?: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <div className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <motion.div
        className="absolute inset-0 rounded-[6%] border border-ice/60 glow-line"
        initial={reduce ? { rotate: 45 } : { scale: 0.3, opacity: 0, rotate: 0 }}
        animate={{ scale: 1, opacity: 1, rotate: 45 }}
        transition={{ duration: 1.8, delay, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        className="absolute inset-[-14%] rounded-[6%] border border-white/[0.07]"
        initial={reduce ? { rotate: 45 } : { scale: 0.5, opacity: 0, rotate: 0 }}
        animate={{ scale: 1, opacity: 1, rotate: 45 }}
        transition={{ duration: 2.2, delay: delay + 0.15, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

export type Tile = { value: number; suffix?: string; label: string };

/** Floating glass stat tiles that rise in one after another and drift gently. */
export function StatTiles({ tiles, className = "" }: { tiles: Tile[]; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <ul className={`grid grid-cols-2 gap-3 lg:grid-cols-4 ${className}`}>
      {tiles.map((t, i) => (
        <motion.li
          key={t.label}
          className="glass relative overflow-hidden px-5 py-5"
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <div style={reduce ? undefined : { animation: `float-y ${6 + i}s ease-in-out ${i * 0.4}s infinite` }}>
          <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent [animation:sweep_5s_ease-in-out_infinite]" />
          <p className="display text-[28px] text-ice text-glow">
            <Count to={t.value} suffix={t.suffix} />
          </p>
          <p className="mt-1 text-[12px] text-soft">{t.label}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
