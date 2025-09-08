"use client";

import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  FileText,
  ShieldCheck,
  UploadCloud,
  Timer,
  Wallet,
} from "lucide-react";

type StepKey = "credit" | "docs" | "apply" | "funding";

const steps: { key: StepKey; title: string; blurb: string; icon: React.ElementType }[] = [
  {
    key: "credit",
    title: "1) Check your credit (soft)",
    blurb: "Open the full 3-bureau report and save as PDF. No hard pull for pre-qual.",
    icon: ShieldCheck,
  },
  {
    key: "docs",
    title: "2) Grab your docs",
    blurb: "Credit report PDF, ID, and recent bank statements (business or personal).",
    icon: FileText,
  },
  {
    key: "apply",
    title: "3) Send the form",
    blurb: "Finish the short application and upload your PDF. We match you fast.",
    icon: UploadCloud,
  },
  {
    key: "funding",
    title: "4) Get funded (24–72 hrs)",
    blurb: "Approval lands quick. If terms look good and docs are set, money moves.",
    icon: Timer,
  },
];

const fade = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function HowItWorksPage() {
  const [progress, setProgress] = useState<Record<StepKey, boolean>>({
    credit: false,
    docs: false,
    apply: false,
    funding: false,
  });

  const doneCount = useMemo(() => Object.values(progress).filter(Boolean).length, [progress]);
  const pct = Math.round((doneCount / steps.length) * 100);

  const [showToast, setShowToast] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const reduce = useReducedMotion();

  // create confetti specs once
  const confetti = useMemo(
    () =>
      Array.from({ length: 28 }).map((_, i) => ({
        // random horizontal start (as %), random delay/duration
        left: `${Math.random() * 100}%`,
        delay: 0.1 * i + Math.random() * 0.6,
        duration: 1.8 + Math.random() * 1.8,
        size: 6 + Math.floor(Math.random() * 6),
        // alternate colors: yellow + navy + white
        color:
          i % 3 === 0
            ? "var(--brand-yellow)"
            : i % 3 === 1
            ? "var(--brand-navy)"
            : "#ffffff",
        rotate: Math.random() * 360,
      })),
    []
  );

  // trigger celebration once when hitting 100%
  useEffect(() => {
    if (pct === 100) {
      setCelebrate(true);
      setShowToast(true);
      const t = setTimeout(() => setShowToast(false), 3600);
      return () => clearTimeout(t);
    }
  }, [pct]);

  function toggle(k: StepKey) {
    setProgress((p) => ({ ...p, [k]: !p[k] }));
  }

  return (
    <div className="container py-12 md:py-16 relative overflow-hidden">
      {/* 🎉 Confetti (only when complete) */}
      <AnimatePresence>
        {celebrate && !reduce && (
          <motion.div
            key="confetti"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-[40]"
          >
            {confetti.map((c, i) => (
              <motion.span
                key={i}
                initial={{ y: -40, opacity: 0, rotate: c.rotate }}
                animate={{
                  y: ["-40px", "105%"],
                  opacity: [1, 1, 0.8],
                  rotate: [c.rotate, c.rotate + 240],
                }}
                transition={{
                  delay: c.delay,
                  duration: c.duration,
                  repeat: 1, // two cascades
                  repeatDelay: 0.3,
                  ease: "easeOut",
                }}
                style={{
                  position: "absolute",
                  left: c.left,
                  top: 0,
                  width: c.size,
                  height: c.size,
                  background: c.color,
                  borderRadius: 2,
                  boxShadow: "0 0 0 1px rgba(0,0,0,0.04)",
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔔 Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            key="toast"
            initial={{ y: -20, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="fixed left-1/2 top-6 z-[50] -translate-x-1/2 rounded-xl2 border border-[var(--brand-border)] bg-white px-4 py-2 shadow-soft"
          >
            <div className="flex items-center gap-2 text-sm text-[var(--brand-navy)]">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--brand-yellow)]" />
              <b>All steps done!</b> You’re ready to apply.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div variants={fade} initial="hidden" animate="show" className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-border)] bg-white px-3 py-1 text-xs text-[var(--brand-navy)]">
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--brand-yellow)]" />
          Simple • Transparent • Fast
        </span>
        <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight text-[var(--brand-navy)]">
          How it works (in 4 moves)
        </h1>
        <p className="mt-3 text-[var(--brand-navy)]/80">
          Follow the steps, upload once, and go. No upfront fees. Real people here.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr,360px]">
        {/* Left: Steps */}
        <div className="grid gap-8">
          {steps.map(({ key, title, blurb, icon: Icon }, idx) => (
            <motion.section
              key={key}
              variants={fade}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-xl2 bg-white border border-[var(--brand-border)] shadow-soft p-6"
            >
              <div className="flex items-start gap-4">
                {/* Icon pill */}
                <div className="grid h-12 w-12 place-items-center rounded-xl2 bg-[var(--brand-navy)] text-white ring-2 ring-[var(--brand-yellow)]/80 shrink-0">
                  <Icon className="h-6 w-6" />
                </div>

                <div className="min-w-0">
                  <h2 className="text-lg md:text-xl font-semibold text-[var(--brand-navy)]">{title}</h2>
                  <p className="mt-1 text-sm text-[var(--brand-navy)]/80">{blurb}</p>

                  {/* Step-specific content */}
                  {key === "credit" && (
                    <div className="mt-4 grid gap-4 md:grid-cols-[1fr,300px]">
                      <div className="text-sm text-[var(--brand-navy)]/80">
                        <ol className="list-decimal list-inside space-y-1">
                          <li>
                            Tap{" "}
                            <a
                              className="underline hover:text-[var(--brand-navy)]"
                              href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Check Your FICO
                            </a>{" "}
                            and sign in.
                          </li>
                          <li>Open the full 3-bureau report → “Save/Export as PDF”.</li>
                          <li>Keep the PDF ready for the Apply page.</li>
                        </ol>
                        <p className="mt-2">
                          <b className="text-[var(--brand-navy)]">Important:</b> Don’t send logins. We only accept the PDF.
                        </p>
                      </div>
                      <div className="relative aspect-[4/3] rounded-xl2 border border-[var(--brand-border)] bg-white overflow-hidden grid place-items-center p-3">
                        <Image
                          src="/howitworks-credit.png"
                          alt="Download your full report as PDF"
                          width={800}
                          height={600}
                          className="object-contain w-full h-auto"
                        />
                        <span className="absolute inset-x-0 top-0 h-1 bg-[var(--brand-yellow)]" />
                      </div>
                    </div>
                  )}

                  {key === "docs" && (
                    <div className="mt-4 grid gap-3 text-sm">
                      <div className="rounded-xl2 border border-[var(--brand-border)] bg-white p-4">
                        <p className="font-medium text-[var(--brand-navy)]">What you’ll need</p>
                        <ul className="mt-2 list-disc list-inside space-y-1 text-[var(--brand-navy)]/80">
                          <li>Full credit report PDF (from step 1)</li>
                          <li>Government ID (driver’s license or passport)</li>
                          <li><b>Business:</b> last 3 months bank statements, EIN</li>
                          <li><b>Personal:</b> recent pay stubs or income proof</li>
                        </ul>
                      </div>
                      <div className="rounded-xl2 border border-[var(--brand-border)] bg-white p-4">
                        <p className="font-medium text-[var(--brand-navy)]">Make it smooth</p>
                        <ul className="mt-2 list-disc list-inside space-y-1 text-[var(--brand-navy)]/80">
                          <li>Use actual PDFs (no photos of screens).</li>
                          <li>Name files clearly: <i>Lastname_Report.pdf</i>, <i>Lastname_ID.pdf</i></li>
                          <li>Total upload size under 10 MB.</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {key === "apply" && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Link href="/apply" className="btn-page">Go to Application</Link>
                      <a
                        href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-page-outline"
                      >
                        Check Your FICO
                      </a>
                    </div>
                  )}

                  {key === "funding" && (
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      <div className="text-sm">
                        <p className="font-medium text-[var(--brand-navy)]">What happens next</p>
                        <ul className="mt-2 list-disc list-inside space-y-1 text-[var(--brand-navy)]/80">
                          <li>We review and may DM for a quick clarification.</li>
                          <li>See offers with terms, rates, and amounts.</li>
                          <li>Accept → finalize → funds in 24–72 hrs.</li>
                        </ul>
                      </div>
                      <div className="rounded-xl2 border border-[var(--brand-border)] bg-white p-4">
                        <div className="flex items-center gap-3">
                          <Wallet className="h-5 w-5 text-[var(--brand-navy)]" />
                          <p className="font-medium text-[var(--brand-navy)]">No upfront fees</p>
                        </div>
                        <p className="mt-1 text-sm text-[var(--brand-navy)]/80">
                          Any lender fees are disclosed up front. You decide.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Complete step toggle */}
                  <button
                    onClick={() => toggle(key)}
                    className={`mt-4 inline-flex items-center gap-2 rounded-xl2 border px-3 py-1.5 text-sm transition
                      ${
                        progress[key]
                          ? "border-emerald-400/40 bg-emerald-50 text-emerald-700"
                          : "border-[var(--brand-border)] hover:bg-gray-50 text-[var(--brand-navy)]/70"
                      }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {progress[key] ? "Marked as done" : "Mark this step done"}
                  </button>
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Right: Sticky progress + meter */}
        <aside className="lg:sticky lg:top-24 h-max">
          <div className="rounded-xl2 bg-white border border-[var(--brand-border)] shadow-soft p-6">
            <p className="uppercase tracking-wider text-xs text-[var(--brand-navy)]/60">Your progress</p>

            {/* Meter */}
            <div className="mt-3">
              <div className="h-2 w-full rounded-full bg-gray-100">
                <motion.div
                  className="h-2 rounded-full bg-[var(--brand-yellow)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                />
              </div>
              <div className="mt-1 text-xs text-[var(--brand-navy)]/70">{pct}% complete</div>
            </div>

            {/* Quick links */}
            <div className="mt-5 grid gap-2">
              <Link href="/apply" className="btn-page text-center">Apply Now</Link>
              <a
                href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-page-outline text-center"
              >
                Check Your FICO
              </a>
            </div>

            <p className="mt-4 text-xs text-[var(--brand-navy)]/70">
              Questions? <Link href="/contact" className="underline">Contact us</Link> — real humans here.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
