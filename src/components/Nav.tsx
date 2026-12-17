"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { MENU_EXTRA, NAV, VENTURES } from "@/content/site";

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-[background,border-color,backdrop-filter] duration-500 ${
          solid || open ? "border-b border-white/10 bg-black/70 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between">
          <Link href="/" aria-label="QUBE Ventures home" className="flex items-center gap-3">
            <Image src="/brand/qube-mark.png" alt="" width={271} height={300} className="h-8 w-auto" priority />
            <Image src="/brand/qube-wordmark.png" alt="QUBE Ventures Limited" width={480} height={98} className="h-[18px] w-auto" priority />
          </Link>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`relative text-[12.5px] tracking-[0.04em] transition-colors hover:text-white ${path.startsWith(n.href) ? "text-white after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:bg-ice" : "text-soft"}`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="group flex items-center gap-3 font-[family-name:var(--font-wide)] text-[9.5px] uppercase tracking-[0.28em]"
          >
            <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-3 w-7">
              <span className={`absolute left-0 h-px w-full bg-white transition-transform duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-full bg-white transition-transform duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[55] overflow-y-auto bg-black pt-[72px]"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
            <div className="wrap relative grid gap-14 py-12 lg:grid-cols-12 lg:py-20">
              <nav aria-label="Menu" className="lg:col-span-7">
                <ul>
                  {[...NAV, ...MENU_EXTRA].map((n, i) => (
                    <motion.li
                      key={n.href}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + i * 0.04, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="border-b border-white/10"
                    >
                      <Link href={n.href} className="group flex items-baseline justify-between py-3">
                        <span className="display text-[clamp(18px,2.4vw,30px)] leading-none text-white/70 transition-all duration-500 group-hover:translate-x-2 group-hover:text-ice">
                          {n.label}
                        </span>
                        <span className="mono text-mute">{String(i + 1).padStart(2, "0")}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <motion.div
                className="lg:col-span-4 lg:col-start-9"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <p className="eyebrow mb-6">Ventures</p>
                <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                  {VENTURES.map((v) => (
                    <li key={v.slug}>
                      <Link href={`/ventures/${v.slug}`} className="link-underline text-sm text-soft hover:text-white">
                        {v.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="display mt-14 text-lg">Engineering the future.</p>
                <p className="mt-2 text-sm text-mute">Built in Bangladesh. Designed for the World.</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
