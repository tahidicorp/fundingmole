"use client";

import { motion, Variants } from "framer-motion";
import { Timer, ShieldCheck, Wallet, Rocket } from "lucide-react";

const items = [
  { label: "Fast approvals", Icon: Timer },
  { label: "Soft credit checks", Icon: ShieldCheck },
  { label: "Loan amounts up to $500K", Icon: Wallet },
  { label: "Funding within 24–72 hours", Icon: Rocket },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" }, // ✅ single string, not array
  },
};

export default function BenefitsRow() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="flex gap-4 overflow-x-auto snap-x pb-2"
    >
      {items.map(({ label, Icon }) => (
        <motion.div
          key={label}
          variants={item}
          whileHover={{ y: -4, rotate: [-0.2, 0.2, 0], transition: { duration: 0.25 } }}
          className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-auto
                     rounded-xl2 bg-white border border-[var(--brand-border)] shadow-soft
                     p-5 md:min-w-[260px]"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl2 bg-[var(--brand-navy)] text-white ring-2 ring-[var(--brand-yellow)]/80">
              <Icon className="h-5 w-5" />
            </div>
            <div className="font-medium text-[var(--brand-navy)]">{label}</div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
