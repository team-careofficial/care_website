"use client";
import { motion, useReducedMotion } from "framer-motion";

/** Every page enters with a soft zoom-and-focus, like a slide arriving. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 1.025, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={() => {
        // clear filter/transform so nothing inside is trapped in a new containing block
        const el = document.getElementById("page-root");
        if (el) {
          el.style.filter = "none";
          el.style.transform = "none";
        }
      }}
      id="page-root"
      style={{ transformOrigin: "50% 30vh" }}
    >
      {children}
    </motion.div>
  );
}
