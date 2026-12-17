"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const SLIDES = [
  { href: "/about", n: "01", t: "About QUBE", d: "Three dimensions, three founders, one vision.", img: "/brand/qube-mark.png" },
  { href: "/ventures", n: "02", t: "Ventures", d: "Ten ventures across hardware, software and people.", img: "/brand/ventures/qube-digital.png" },
  { href: "/care", n: "03", t: "C.A.R.E.", d: "Our flagship: intelligent assistive mobility.", img: "/brand/ventures/care.png" },
  { href: "/innovations", n: "04", t: "Innovations", d: "Three generations of the C.A.R.E. wheelchair.", img: "/brand/ventures/qube-gadgets.png" },
  { href: "/research", n: "05", t: "Research", d: "Eight research areas. One method: build, test, refine.", img: "/brand/ventures/qube-labs.png" },
  { href: "/recognition", n: "06", t: "Recognition", d: "From Bangladesh to Japan, Malaysia, Turkey and Taiwan.", img: "/brand/ventures/qube-robotics.png" },
  { href: "/impact", n: "07", t: "Impact", d: "Robotics education and technology for everyone.", img: "/brand/ventures/care-foundation.png" },
  { href: "/founders", n: "08", t: "Founders", d: "Hardware, software, connectivity: X, Y and Z.", img: "/brand/qube-mark.png" },
  { href: "/newsroom", n: "09", t: "Newsroom", d: "Announcements, milestones and results.", img: "/brand/ventures/qube-electronics.png" },
];

function Slide({ s }: { s: (typeof SLIDES)[number] }) {
  return (
    <Link href={s.href} className="group relative flex h-[min(62vh,460px)] w-[min(78vw,360px)] shrink-0 flex-col overflow-hidden border border-white/10 bg-carbon p-6 transition-colors duration-500 hover:border-ice/50">
      <div className="grid-bg absolute inset-0 opacity-60" />
      <span className="absolute left-1/2 top-[42%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-white/10 transition-all duration-700 group-hover:rotate-[135deg] group-hover:border-ice/60 group-hover:shadow-[0_0_30px_rgba(159,211,255,0.25)]" />
      <div className="relative flex items-center justify-between">
        <span className="mono text-ice">{s.n}</span>
        <span className="link-cta text-mute transition-colors group-hover:text-ice">Enter →</span>
      </div>
      <Image src={s.img} alt="" width={120} height={120} className="relative mx-auto mt-[16%] h-16 w-auto object-contain opacity-80 transition-transform duration-700 group-hover:scale-110" />
      <div className="relative mt-auto">
        <p className="display text-[20px]">{s.t}</p>
        <p className="mt-2 text-[13px] text-mute">{s.d}</p>
      </div>
    </Link>
  );
}

/** A horizontal "slide deck" that moves sideways as you scroll down. */
export function HomeDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      {/* desktop: pinned horizontal deck */}
      <section ref={ref} className="relative hidden h-[300vh] border-t border-white/10 lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="wrap mb-10 flex items-end justify-between">
            <div>
              <p className="eyebrow">Explore QUBE</p>
              <p className="display h-sec mt-4">Every dimension,<br />one page at a time.</p>
            </div>
            <div className="w-48">
              <div className="h-px w-full bg-white/15">
                <motion.div className="h-px bg-ice glow-line" style={{ width: bar }} />
              </div>
              <p className="mono mt-2 text-right text-mute">SCROLL →</p>
            </div>
          </div>
          <motion.div style={reduce ? undefined : { x }} className="flex gap-5 pl-[max(44px,calc((100vw-1240px)/2+44px))]">
            {SLIDES.map((s) => (
              <Slide key={s.href} s={s} />
            ))}
          </motion.div>
        </div>
      </section>
      {/* mobile & tablet: swipeable row */}
      <section className="border-t border-white/10 py-20 lg:hidden">
        <div className="wrap">
          <p className="eyebrow">Explore QUBE</p>
          <p className="display h-sec mt-4">Every dimension, one page at a time.</p>
        </div>
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none]">
          {SLIDES.map((s) => (
            <div key={s.href} className="snap-start">
              <Slide s={s} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
