"use client";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MENU_EXTRA, NAV } from "@/content/site";

const LABELS: Record<string, string> = Object.fromEntries([...NAV, ...MENU_EXTRA, { label: "Home", href: "/" }].map((n) => [n.href, n.label]));
const labelFor = (path: string) => LABELS[path] || LABELS["/" + path.split("/")[1]] || "QUBE";

const CLOSED = "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)";
const OPEN = "polygon(50% -75%, 175% 50%, 50% 175%, -75% 50%)";

/** Diamond "morph" transition between pages, in the spirit of a cinematic slide deck. */
export function RouteTransition() {
  const router = useRouter();
  const path = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "cover" | "reveal">("idle");
  const [label, setLabel] = useState("");
  const target = useRef<string | null>(null);

  useEffect(() => {
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element)?.closest?.("a");
      if (!a || a.target || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page / hash links
      e.preventDefault();
      e.stopPropagation();
      target.current = url.pathname + url.search + url.hash;
      setLabel(labelFor(url.pathname));
      setPhase("cover");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [reduce]);

  useEffect(() => {
    if (phase === "cover" && target.current) {
      const t = setTimeout(() => router.push(target.current!), 720);
      return () => clearTimeout(t);
    }
  }, [phase, router]);

  useEffect(() => {
    if (phase !== "cover") return;
    const t = setTimeout(() => setPhase("reveal"), 260);
    return () => clearTimeout(t);
    // run when the new route has rendered
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  return (
    <AnimatePresence onExitComplete={() => setPhase("idle")}>
      {phase === "cover" && (
        <motion.div
          key="cover"
          className="pointer-events-auto fixed inset-0 z-[100] flex items-center justify-center bg-black"
          initial={{ clipPath: CLOSED }}
          animate={{ clipPath: OPEN }}
          exit={{ clipPath: CLOSED }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="grid-bg absolute inset-0 opacity-60" />
          <motion.div
            className="absolute h-[46vmin] w-[46vmin] rotate-45 border border-ice/70 glow-line"
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="absolute h-[62vmin] w-[62vmin] rotate-45 border border-white/10"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div className="relative flex flex-col items-center" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }}>
            <Image src="/brand/qube-mark.png" alt="" width={271} height={300} className="h-10 w-auto" />
            <span className="display mt-5 text-[13px] tracking-[0.4em] text-white text-glow">{label}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
