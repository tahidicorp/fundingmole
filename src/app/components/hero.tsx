"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

/** tiny count-up hook (no extra deps) */
function useCountUp(target: number, durationMs = 1500) {
  const [val, setVal] = useState(0);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) { setVal(target); return; }
    const step = (t: number) => {
      if (startRef.current === null) startRef.current = t;
      const p = Math.min(1, (t - startRef.current) / durationMs);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * target));
      if (p < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, durationMs, reduce]);

  return val;
}

function Stat({ label, value, prefix = "", suffix = "" }: { label: string; value: number; prefix?: string; suffix?: string; }) {
  const v = useCountUp(value);
  const display =
    prefix === "$"
      ? `${prefix}${v.toLocaleString()}${suffix}`
      : `${prefix}${v}${suffix}`;

  return (
    <div className="rounded-xl2 bg-white border border-[var(--brand-border)] shadow-soft p-5 text-center">
      <div className="text-3xl font-extrabold text-[var(--brand-navy)]">{display}</div>
      <div className="mt-1 text-sm text-[var(--brand-navy)]/70">{label}</div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.08 * i },
  }),
};

export default function Hero() {
  return (
    <section className="relative">
      {/* lively star background */}
      <div className="bg-stars" aria-hidden />

      <div className="container relative z-10 grid gap-10 md:grid-cols-2 md:items-center py-16 md:py-24">
        {/* LEFT: copy */}
        <motion.div initial="hidden" animate="show" className="max-w-xl">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-border)] bg-white px-3 py-1 text-xs text-[var(--brand-navy)]"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--brand-yellow)]" />
            FundingMole • Nationwide lender network
          </motion.span>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--brand-navy)]"
          >
            Fast, Flexible Funding
            <span className="block mt-1 text-[var(--brand-navy)]/90">— Without the Hassle</span>
          </motion.h1>

          <motion.div variants={fadeUp} custom={1.5} className="mt-3">
            <span className="accent-line" />
          </motion.div>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-5 text-lg text-[var(--brand-navy)]/80"
          >
            Business and personal options starting at <span className="font-semibold text-[var(--brand-navy)]">600 FICO</span>.
            Approvals in hours, funding in <span className="font-semibold">24–72 hrs</span>.
          </motion.p>

          {/* CTAs — navy buttons (yellow text on hover via your globals) */}
          <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-wrap gap-3">
            <Link href="/how-it-works" className="btn-page">Learn How It Works</Link>
            <Link href="/apply" className="btn-page">Apply Now</Link>
          </motion.div>
        </motion.div>

        {/* RIGHT: image card (no crop) */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="relative mx-auto md:mx-0 w-full max-w-xl"
        >
          <div className="relative aspect-[4/3] rounded-2xl bg-white border border-[var(--brand-border)] shadow-soft overflow-hidden grid place-items-center p-6">
            <Image
              src="/hero-collage.png"        
              alt="FundingMole overview"
              width={900}
              height={675}
              className="object-contain w-full h-auto"
              priority
            />
            <span className="absolute inset-x-0 top-0 h-1 bg-[var(--brand-yellow)]" />
          </div>
        </motion.div>
      </div>

      {/* STATS ROW (animated counters) */}
      <div className="container pb-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          <Stat prefix="$" value={500000} label="Max business funding" />
          <Stat value={72} suffix=" hrs" label="Typical time to fund" />
          <Stat value={600} suffix="+" label="Minimum FICO to start" />
        </div>
      </div>
    </section>
  );
}
