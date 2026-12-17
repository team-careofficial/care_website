"use client";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MEDIA } from "@/content/site";
import { DiamondFrame } from "./Hud";

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.35]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {MEDIA.heroVideo ? (
        <video className="absolute inset-0 h-full w-full object-cover opacity-50" src={MEDIA.heroVideo} autoPlay muted loop playsInline />
      ) : (
        <>
          <div className="grid-bg absolute inset-0" />
          <div className="absolute left-1/2 top-[40%] h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(159,211,255,0.13),rgba(159,211,255,0.02)_60%,transparent)]" />
          <motion.div style={{ y, scale, opacity: fade }} className="absolute inset-x-0 top-0 h-[80%]">
            <div className="absolute inset-0 top-[6%]"><DiamondFrame size="50vmin" delay={0.3} /></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div initial={reduce ? false : { opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                <Image src="/brand/qube-mark.png" alt="" width={271} height={300} priority className="h-[34vmin] w-auto opacity-[0.12]" />
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
