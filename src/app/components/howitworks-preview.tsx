"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const steps = [
  { t: "Pre-Qualification (soft pull)", d: "Share your full report PDF. No hard inquiry for pre-qual." },
  { t: "Upload Documents (secure)", d: "Bank statements & ID help us match you to the best lenders." },
  { t: "Get Funded (24–72 hrs)", d: "Once approved and docs complete, funds can land fast." },
];

export default function HowItWorksPreview() {
  return (
    <>
      <ol className="grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <motion.li
            key={s.t}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="p-5 rounded-xl2 bg-[var(--brand-surface)] border border-white/10"
          >
            <div className="text-brand-muted text-sm mb-2">Step {i + 1}</div>
            <div className="font-semibold">{s.t}</div>
            <p className="mt-2 text-sm text-brand-muted">{s.d}</p>
          </motion.li>
        ))}
      </ol>

      <div className="mt-6 flex gap-4">
        <Link href="/how-it-works" className="px-5 py-2.5 rounded-xl2 bg-brand-accent text-black font-medium shadow-soft">
          Learn How It Works → Apply
        </Link>
        <a
          href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-xl2 border border-white/20 hover:border-white/40"
        >
          Check Your FICO
        </a>
      </div>
    </>
  );
}
