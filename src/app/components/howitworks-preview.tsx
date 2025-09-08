"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FileBadge, Upload, Rocket } from "lucide-react";

const steps = [
  { t: "Pre-Qualification (soft pull)", d: "Upload your full credit report PDF. No hard inquiry for pre-qual.", Icon: FileBadge },
  { t: "Upload Documents (secure)", d: "Bank statements & ID help us match you to the best lenders.", Icon: Upload },
  { t: "Get Funded (24–72 hrs)", d: "Once approved and docs are complete, funds can land fast.", Icon: Rocket },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function HowItWorksPreview() {
  return (
    <section className="relative">
      {/* Desktop connector line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className="hidden md:block absolute left-1/2 top-16 z-0 h-1 w-[72%] -translate-x-1/2 bg-[var(--brand-yellow)]/60 rounded-full"
        aria-hidden
      />

      <motion.ol
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative grid gap-5 md:grid-cols-3"
      >
        {steps.map(({ t, d, Icon }, i) => (
          <motion.li
            key={t}
            variants={item}
            whileHover={{ y: -3 }}
            className="relative z-10 rounded-xl2 bg-white border border-[var(--brand-border)] shadow-soft p-5"
          >
            {/* Number badge + icon pill */}
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--brand-yellow)] text-[var(--brand-navy)] font-bold">
                {i + 1}
              </span>
              <div className="grid h-10 w-10 place-items-center rounded-xl2 bg-[var(--brand-navy)] text-white ring-2 ring-[var(--brand-yellow)]/80">
                <Icon className="h-5 w-5" />
              </div>
            </div>

            <h3 className="mt-4 text-base md:text-lg font-semibold text-[var(--brand-navy)]">{t}</h3>
            <p className="mt-2 text-sm text-[var(--brand-navy)]/80">{d}</p>

            {/* tiny accent line */}
            <span className="mt-4 inline-block h-1 w-14 rounded-full bg-[var(--brand-yellow)]" />
          </motion.li>
        ))}
      </motion.ol>

      {/* CTAs */}
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/how-it-works" className="btn-page">
          Learn How It Works
        </Link>
        <a
          href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-page-outline"
        >
          Check Your FICO
        </a>
      </div>
    </section>
  );
}
