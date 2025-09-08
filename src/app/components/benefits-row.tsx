"use client";

import { motion } from "framer-motion";
import { Timer, ShieldCheck, Wallet, Rocket } from "lucide-react";

const items = [
  { label: "Fast approvals", Icon: Timer, desc: "Most decisions in hours" },
  { label: "Soft credit checks", Icon: ShieldCheck, desc: "Pre-qual without a hard pull" },
  { label: "Loan amounts up to $500K", Icon: Wallet, desc: "Flexible, multi-product options" },
  { label: "Funding within 24–72 hours", Icon: Rocket, desc: "Once docs are verified" },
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
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: ["easeOut"] } },
};

export default function BenefitsRow() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="relative"
    >
      {/* Mobile: horizontal snap; Desktop: 4-column grid */}
      <div className="flex gap-4 overflow-x-auto md:overflow-visible md:grid md:grid-cols-4 md:gap-6 scroll-px-6 snap-x snap-mandatory">
        {items.map(({ label, Icon, desc }, idx) => (
          <motion.div
            key={label}
            variants={item}
            whileHover={{ y: -4, rotate: [-0.2, 0.2, 0], transition: { duration: 0.25 } }}
            className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-auto
                       rounded-xl2 bg-white border border-[var(--brand-border)] shadow-soft
                       p-5 md:p-6 relative overflow-hidden"
          >
            {/* subtle yellow accent bar */}
            <span className="absolute inset-x-0 top-0 h-1 bg-[var(--brand-yellow)]" />

            <div className="flex items-center gap-3">
              <div
                className="grid h-12 w-12 place-items-center rounded-xl2
                           bg-[var(--brand-navy)] text-white
                           ring-2 ring-[var(--brand-yellow)]/80 shadow-[0_6px_16px_rgba(11,19,43,0.15)]"
                aria-hidden
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="font-semibold text-[var(--brand-navy)] leading-tight">{label}</div>
            </div>

            {desc && (
              <p className="mt-3 text-sm text-[var(--brand-navy)]/80">
                {desc}
              </p>
            )}

            {/* hover glow */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-1 rounded-2xl"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              style={{
                background:
                  "radial-gradient(24rem 12rem at 20% 0%, rgba(255,214,10,0.12), transparent 60%)",
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Mobile hint (optional) */}
      <div className="md:hidden mt-2 text-xs text-[var(--brand-muted)]">Swipe for more →</div>
    </motion.div>
  );
}
