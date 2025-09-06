"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  FileText,
  ShieldCheck,
  Timer,
  Wallet,
  HelpCircle,
  MessageCircle,
} from "lucide-react";

type QAItem = {
  q: string;
  a: React.ReactNode;
  tags: string[];
  icon?: React.ElementType;
};

const DATA: Record<string, QAItem[]> = {
  "Getting Started": [
    {
      q: "Will this hurt my credit?",
      a: "No — pre-qualification uses soft pulls, not hard inquiries. A hard pull may occur later only if you accept a specific offer.",
      tags: ["soft pull", "credit", "prequal"],
      icon: ShieldCheck,
    },
    {
      q: "What credit score do I need?",
      a: (
        <>
          Minimum <b>600 FICO</b>. If you’re under 600, start with{" "}
          <Link className="underline" href="/credit-assistance">
            Credit Assistance
          </Link>{" "}
          to rebuild before applying again.
        </>
      ),
      tags: ["fico", "credit score", "requirement"],
      icon: FileText,
    },
    {
      q: "How fast can I get funded?",
      a: "Many approvals finalize within 24–72 hours after we receive your documents.",
      tags: ["timeline", "speed", "turnaround"],
      icon: Timer,
    },
  ],
  "Products & Limits": [
    {
      q: "What’s the max loan amount?",
      a: "Business up to $500K+ and personal up to $50K, depending on profile and lender review.",
      tags: ["limits", "amount", "loan size"],
      icon: Wallet,
    },
    {
      q: "Which products do you offer?",
      a: (
        <>
          Business: MCAs, SBA, term loans, lines of credit, business credit cards, equipment
          financing, merchant accounts. Personal: loans, credit cards, auto, boat, home (availability varies).
        </>
      ),
      tags: ["products", "business", "personal"],
      icon: HelpCircle,
    },
  ],
  Security: [
    {
      q: "Is my information safe?",
      a: (
        <>
          Yes. Upload PDFs via our encrypted form — never send logins/passwords. We do not sell your
          data. See our <Link className="underline" href="/privacy">Privacy Policy</Link>.
        </>
      ),
      tags: ["security", "privacy", "safety"],
      icon: ShieldCheck,
    },
    {
      q: "What documents are required?",
      a: (
        <>
          Full credit report PDF (3-bureau preferred), government ID, and recent bank statements
          (business or personal). Keep total upload size under 10MB.
        </>
      ),
      tags: ["documents", "requirements", "upload"],
      icon: FileText,
    },
  ],
};

function QA({
  item,
  open,
  onToggle,
  idx,
}: {
  item: QAItem;
  open: boolean;
  onToggle: () => void;
  idx: number;
}) {
  const Icon = item.icon ?? HelpCircle;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.35, delay: idx * 0.03 }}
      className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10"
    >
      <button
        className="w-full flex items-start gap-3 p-5 text-left"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="grid h-10 w-10 place-items-center rounded-xl2 bg-black/40 border border-white/10 shrink-0">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold text-white">{item.q}</h3>
            <ChevronDown
              className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </div>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="pt-3 text-brand-muted text-sm">{item.a}</div>
                {item.tags?.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs rounded-full border border-white/10 px-2 py-0.5 text-brand-muted"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </button>
    </motion.div>
  );
}

export default function FAQ() {
  const [query, setQuery] = useState("");
  const [openKey, setOpenKey] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DATA;
    const out: typeof DATA = {};
    for (const [group, items] of Object.entries(DATA)) {
      const match = items.filter(
        (i) =>
          i.q.toLowerCase().includes(q) ||
          (typeof i.a === "string" && i.a.toLowerCase().includes(q)) ||
          i.tags.some((t) => t.toLowerCase().includes(q))
      );
      if (match.length) out[group] = match;
    }
    return out;
  }, [query]);

  return (
    <div className="container py-12 md:py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-3xl"
      >
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-brand-muted">
          Quick answers about credit checks, documents, timelines, and limits. Still stuck?
          <Link className="underline ml-1" href="/contact">Reach out</Link>.
        </p>

        {/* Search */}
        <div className="mt-5 relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search FAQs (e.g., soft pull, 600 FICO, documents)"
            className="w-full rounded-xl2 bg-[var(--brand-surface)] border border-white/10 px-10 py-3"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-muted" />
        </div>
      </motion.div>

      {/* Content */}
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr,360px]">
        {/* Left: groups */}
        <div className="grid gap-10">
          {Object.keys(filtered).length === 0 ? (
            <p className="text-brand-muted">No results. Try a different search.</p>
          ) : (
            Object.entries(filtered).map(([group, items]) => (
              <section key={group}>
                <h2 className="text-xl font-semibold mb-4">{group}</h2>
                <div className="grid gap-4">
                  {items.map((item, i) => {
                    const key = `${group}-${item.q}`;
                    const open = openKey === key;
                    return (
                      <QA
                        key={key}
                        item={item}
                        open={open}
                        onToggle={() => setOpenKey(open ? null : key)}
                        idx={i}
                      />
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>

        {/* Right: Quick links / CTAs */}
        <aside className="lg:sticky lg:top-24 h-max">
          <div className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-6">
            <p className="uppercase tracking-wider text-xs text-brand-muted">Quick links</p>
            <div className="mt-3 grid gap-2">
              <Link
                href="/how-it-works"
                className="px-4 py-2.5 rounded-xl2 bg-brand-accent text-black font-medium text-center shadow-soft"
              >
                Learn How It Works → Apply
              </Link>
              <a
                href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl2 border border-white/20 hover:border-white/40 text-center"
              >
                Check Your FICO
              </a>
              <Link
                href="/services"
                className="px-4 py-2.5 rounded-xl2 border border-white/10 hover:border-white/30 text-center"
              >
                See Services
              </Link>
            </div>

            <div className="mt-6 rounded-xl2 border border-white/10 p-4">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                <p className="font-medium">Still have questions?</p>
              </div>
              <p className="mt-1 text-sm text-brand-muted">
                Real humans here. We’ll help you figure out the best path.
              </p>
              <Link href="/contact" className="inline-block mt-3 underline underline-offset-4">
                Contact us
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
