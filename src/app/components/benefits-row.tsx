"use client";

import { motion } from "framer-motion";
import { Timer, ShieldCheck, Wallet, Rocket } from "lucide-react";

const items = [
  { label: "Fast approvals", Icon: Timer },
  { label: "Soft credit checks", Icon: ShieldCheck },
  { label: "Loan amounts up to $500K", Icon: Wallet },
  { label: "Funding within 24–72 hours", Icon: Rocket },
];

export default function BenefitsRow() {
  return (
    <div className="grid gap-6 md:grid-cols-4">
      {items.map(({ label, Icon }, idx) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: idx * 0.06 }}
          className="group p-5 rounded-xl2 bg-[var(--brand-surface)] border border-white/10 hover:border-white/20"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl2 bg-black/40 border border-white/10">
              <Icon className="h-5 w-5" />
            </div>
            <div className="font-medium">{label}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
