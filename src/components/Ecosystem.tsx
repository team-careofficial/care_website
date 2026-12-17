"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { VENTURES } from "@/content/site";
import { StatusBadge } from "./StatusBadge";

export function Ecosystem() {
  const [i, setI] = useState(0);
  const v = VENTURES[i];
  return (
    <div className="grid border-y border-white/10 lg:grid-cols-12">
      <ul className="lg:col-span-6 lg:border-r lg:border-white/10" role="tablist" aria-label="QUBE ventures">
        {VENTURES.map((x, k) => {
          const on = k === i;
          return (
            <li key={x.slug} className="border-b border-white/10 last:border-b-0">
              <button
                role="tab"
                aria-selected={on}
                aria-controls="venture-panel"
                onMouseEnter={() => setI(k)}
                onFocus={() => setI(k)}
                onClick={() => setI(k)}
                className={`group relative flex w-full items-center gap-4 px-2 py-3.5 text-left transition-colors sm:px-5 ${on ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"}`}
              >
                {on && <motion.span layoutId="eco-bar" className="absolute inset-y-0 left-0 w-px bg-ice glow-line" />}
                <span className="mono w-7 text-mute">{String(k + 1).padStart(2, "0")}</span>
                <Image src={x.logo} alt="" width={40} height={40} className={`h-7 w-7 object-contain transition-opacity ${on ? "opacity-100" : "opacity-50"}`} />
                <span className={`h-card flex-1 transition-colors ${on ? "text-white" : "text-white/50"}`}>{x.name}</span>
                <span className="mono hidden text-[11px] uppercase tracking-[0.14em] text-mute sm:inline">{x.domain}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div id="venture-panel" role="tabpanel" className="relative min-h-[440px] overflow-hidden lg:col-span-6">
        <div className="grid-bg absolute inset-0 opacity-70" />
        <div className="absolute left-1/2 top-[38%] h-52 w-52 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-ice/30" />
        <AnimatePresence mode="wait">
          <motion.div
            key={v.slug}
            className="relative flex h-full flex-col p-8 sm:p-12"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start justify-between gap-4">
              <StatusBadge status={v.status} />
              <span className="mono text-mute">AXIS {v.axis}</span>
            </div>
            <Image src={v.logo} alt={`${v.name} logo`} width={160} height={160} className="glow-edge mx-auto my-10 h-28 w-auto object-contain sm:h-36" />
            <h3 className="display text-2xl">{v.name}</h3>
            <p className="mt-3 max-w-md text-sm text-soft">{v.summary}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
              <ul className="flex flex-wrap gap-2">
                {v.focus.slice(0, 3).map((f) => (
                  <li key={f} className="mono border border-white/15 px-2.5 py-1 text-[11px] text-soft">
                    {f}
                  </li>
                ))}
              </ul>
              <Link href={`/ventures/${v.slug}`} className="link-cta link-underline text-ice">
                Explore →
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
