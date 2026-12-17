"use client";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MEDIA } from "@/content/site";

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "28%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.18]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {MEDIA.heroVideo ? (
        <video className="absolute inset-0 h-full w-full object-cover opacity-60" src={MEDIA.heroVideo} autoPlay muted loop playsInline />
      ) : (
        <>
          <div className="grid-bg absolute inset-0" />
          <div className="absolute left-1/2 top-[46%] h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.16),rgba(255,255,255,0.03)_55%,transparent)]" />
          <motion.div style={{ y, scale, opacity: fade }} className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.86, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <Image
                src="/brand/qube-mark.png"
                alt=""
                width={271}
                height={300}
                priority
                className="h-[68vmin] w-auto opacity-[0.22] blur-[0.4px] [mask-image:linear-gradient(to_bottom,#000_30%,transparent_95%)]"
              />
            </motion.div>
          </motion.div>
          {/* axis hairlines */}
          <div className="absolute left-0 right-0 top-[46%] h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          <div className="absolute bottom-0 left-1/2 top-0 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
