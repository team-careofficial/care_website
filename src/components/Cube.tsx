"use client";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Axis = "X" | "Y" | "Z";
type Props = { size?: number; active?: Axis | null; labels?: Partial<Record<Axis, string>> };

/** Minimal CSS-3D cube with its X, Y and Z axes. Drag to rotate; it drifts slowly on its own. */
export function Cube({ size: maxSize = 220, active = null, labels = {} }: Props) {
  const [size, setSize] = useState(maxSize);
  useEffect(() => {
    const fit = () => setSize(Math.round(Math.min(maxSize, (window.innerWidth - 40) / 3.4)));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [maxSize]);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rot = useRef({ x: -24, y: 38, vy: 0.08, drag: false, px: 0, py: 0 });

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const r = rot.current;
      if (!r.drag && !reduce) r.y += r.vy;
      if (ref.current) ref.current.style.transform = `rotateX(${r.x}deg) rotateY(${r.y}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const down = (e: React.PointerEvent) => {
    const r = rot.current;
    r.drag = true;
    r.px = e.clientX;
    r.py = e.clientY;
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const r = rot.current;
    if (!r.drag) return;
    r.y += (e.clientX - r.px) * 0.4;
    r.x = Math.max(-80, Math.min(80, r.x - (e.clientY - r.py) * 0.4));
    r.px = e.clientX;
    r.py = e.clientY;
  };
  const up = () => (rot.current.drag = false);

  const h = size / 2;
  const faces = [
    `rotateY(0deg) translateZ(${h}px)`,
    `rotateY(180deg) translateZ(${h}px)`,
    `rotateY(90deg) translateZ(${h}px)`,
    `rotateY(-90deg) translateZ(${h}px)`,
    `rotateX(90deg) translateZ(${h}px)`,
    `rotateX(-90deg) translateZ(${h}px)`,
  ];
  const len = size * 1.7;
  const axes: { k: Axis; t: string }[] = [
    { k: "X", t: `translate(-50%,-50%)` },
    { k: "Y", t: `translate(-50%,-50%) rotateZ(-90deg)` },
    { k: "Z", t: `translate(-50%,-50%) rotateY(-90deg)` },
  ];

  return (
    <div
      className="relative flex cursor-grab touch-none select-none items-center justify-center active:cursor-grabbing"
      style={{ width: size * 2, height: size * 2, maxWidth: "100%", perspective: size * 5 }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      role="img"
      aria-label="Rotating cube showing the X, Y and Z axes"
    >
      <div ref={ref} className="relative" style={{ width: size, height: size, transformStyle: "preserve-3d" }}>
        {faces.map((t, i) => (
          <div
            key={i}
            className="absolute inset-0 border border-ice/40 bg-white/[0.02] shadow-[inset_0_0_30px_rgba(159,211,255,0.06)]"
            style={{
              transform: t,
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.07) 1px, transparent 1px)",
              backgroundSize: `${size / 4}px ${size / 4}px`,
            }}
          />
        ))}
        {axes.map(({ k, t }) => {
          const on = active === k;
          return (
            <div
              key={k}
              className="absolute left-1/2 top-1/2 flex items-center justify-end"
              style={{ width: len, height: 1, transform: t, transformStyle: "preserve-3d" }}
            >
              <span className={`absolute inset-0 transition-all duration-500 ${on ? "bg-ice glow-line" : active ? "bg-white/15" : "bg-white/45"}`} style={{ height: on ? 2 : 1 }} />
              <span
                className={`mono relative translate-x-8 whitespace-nowrap text-[11px] uppercase tracking-[0.16em] transition-opacity duration-500 ${on || !active ? "opacity-100" : "opacity-30"}`}
              >
                {k}
                {labels[k] ? ` · ${labels[k]}` : ""}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
