"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { CARE_GENERATIONS, MEDIA } from "@/content/site";

/** "Three generations of innovation" — a product carousel that morphs between versions. */
export function Generations() {
  const [[i, dir], set] = useState<[number, number]>([CARE_GENERATIONS.length - 1, 0]);
  const go = (d: number) => set(([k]) => [(k + d + CARE_GENERATIONS.length) % CARE_GENERATIONS.length, d]);
  const g = CARE_GENERATIONS[i];
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <div className="relative overflow-hidden border border-white/10 bg-carbon">
      <div className="grid-bg absolute inset-0 opacity-70" />
      <div className="absolute right-0 top-0 h-full w-1/3 bg-[radial-gradient(70%_60%_at_80%_30%,rgba(159,211,255,0.12),transparent_70%)]" />
      <div className="relative grid min-h-[440px] items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={g.tag}
            className="contents"
            initial="enter"
            animate="center"
            exit="exit"
            custom={dir}
          >
            <motion.div
              className="lg:col-span-4"
              variants={{ enter: { opacity: 0, x: -40 * (dir || 1) }, center: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 40 * (dir || 1) } }}
              transition={{ duration: 0.7, ease }}
            >
              <p className="eyebrow">Generation {i + 1} · {g.year}</p>
              <p className="display mt-4 text-[clamp(26px,3.4vw,40px)] text-ice text-glow">C.A.R.E. {g.tag}</p>
              <p className="mt-2 text-sm text-soft">{g.name}</p>
              <span className={`mono mt-6 inline-block border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] ${g.status === "Demonstrated" ? "border-white bg-white text-black" : "border-ice/60 text-ice"}`}>{g.status}</span>
            </motion.div>
            <motion.div
              className="flex justify-center lg:col-span-4"
              variants={{ enter: { opacity: 0, scale: 0.85, y: 30, filter: "blur(8px)" }, center: { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }, exit: { opacity: 0, scale: 1.08, y: -20, filter: "blur(8px)" } }}
              transition={{ duration: 0.8, ease }}
            >
              {MEDIA.careImage ? (
                <Image src={MEDIA.careImage} alt={`C.A.R.E. ${g.tag}`} width={600} height={600} className="h-64 w-auto object-contain" />
              ) : (
                <div className="relative flex h-56 w-56 items-center justify-center">
                  <span className="absolute inset-6 rotate-45 border border-ice/50 glow-line" />
                  <Image src="/brand/ventures/care.png" alt="" width={120} height={120} className="relative h-24 w-auto" />
                  <span className="mono absolute -bottom-6 text-[9px] uppercase tracking-[0.16em] text-mute">Photo placeholder</span>
                </div>
              )}
            </motion.div>
            <motion.ul
              className="glass space-y-3 p-6 lg:col-span-4"
              variants={{ enter: { opacity: 0, x: 40 * (dir || 1) }, center: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -40 * (dir || 1) } }}
              transition={{ duration: 0.7, ease, delay: 0.05 }}
            >
              {g.points.map((p, k) => (
                <motion.li
                  key={p}
                  className="flex items-center gap-3 text-sm"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + k * 0.08, duration: 0.5 }}
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full border border-ice/70 text-[9px] text-ice">✓</span>
                  {p}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="relative flex items-center justify-between border-t border-white/10 px-6 py-4 sm:px-10">
        <div className="flex gap-2">
          {CARE_GENERATIONS.map((x, k) => (
            <button key={x.tag} onClick={() => set([k, k > i ? 1 : -1])} aria-label={`Show ${x.tag}`} className={`h-1 transition-all duration-500 ${k === i ? "w-10 bg-ice glow-line" : "w-5 bg-white/25 hover:bg-white/50"}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous generation" className="flex h-9 w-9 items-center justify-center border border-white/20 text-sm transition-colors hover:border-ice hover:text-ice">←</button>
          <button onClick={() => go(1)} aria-label="Next generation" className="flex h-9 w-9 items-center justify-center border border-white/20 text-sm transition-colors hover:border-ice hover:text-ice">→</button>
        </div>
      </div>
    </div>
  );
}
