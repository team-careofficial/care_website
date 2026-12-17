"use client";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** SpaceX-style opening: the cube, the wordmark, the line, then the curtain lifts. Plays once per session. */
export function Intro() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("qube-intro") === "1";
    } catch {}
    if (seen || reduce) return;
    setShow(true);
    try {
      sessionStorage.setItem("qube-intro", "1");
    } catch {}
    const t = setTimeout(() => setShow(false), 3200);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setShow(false)}
        >
          <motion.div initial={{ opacity: 0, scale: 0.8, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}>
            <Image src="/brand/qube-mark.png" alt="" width={271} height={300} className="glow-edge h-28 w-auto" priority />
          </motion.div>
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0em" }}
            transition={{ delay: 0.6, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image src="/brand/qube-wordmark.png" alt="QUBE Ventures Limited" width={480} height={98} className="h-8 w-auto" priority />
          </motion.div>
          <motion.span className="mt-8 h-px bg-white/50" initial={{ width: 0 }} animate={{ width: 220 }} transition={{ delay: 1.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
          <motion.p className="eyebrow mt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.8 }}>
            Engineering the future
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
