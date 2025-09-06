"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
    title: "1) Check Your Credit (Soft Pull)",
    blurb:
      "Use our partner link to view your full 3-bureau report and save it as a PDF. No hard inquiry for pre-qualification.",
    icon: ShieldCheck,
  },
  {
    key: "docs",
    title: "2) Gather Your Documents",
    blurb:
      "Recent bank statements, government ID, and your full credit report PDF help us match you with the best lenders.",
    icon: FileText,
  },
  {
    key: "apply",
    title: "3) Submit the Application",
    blurb:
      "Complete the short form and upload your PDF credit report. We’ll review and route to the most suitable options.",
    icon: UploadCloud,
  },
  {
    key: "funding",
    title: "4) Approval & Funding (24–72 hrs)",
    blurb:
      "Most decisions arrive quickly. If approved and docs are complete, funding can land in as little as 1–3 days.",
    icon: Timer,
  },
];

export default function HowItWorksPage() {
  const [progress, setProgress] = useState<Record<StepKey, boolean>>({
    credit: false,
    docs: false,
    apply: false,
    funding: false,
  });

  function toggle(k: StepKey) {
    setProgress((p) => ({ ...p, [k]: !p[k] }));
  }

  return (
    <div className="container py-12 md:py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <span className="inline-block rounded-full border border-white/15 px-3 py-1 text-xs text-brand-muted">
          Simple, transparent, human
        </span>
        <h1 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">
          Getting Funded Is Easy
        </h1>
        <p className="mt-3 text-brand-muted">
          Follow these four steps. Learn what we look for, what to upload, and what to expect next.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr,360px]">
        {/* Left: Steps + demos */}
        <div className="grid gap-8">
          {steps.map(({ key, title, blurb, icon: Icon }, idx) => (
            <motion.section
              key={key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-6"
            >
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-xl2 bg-black/40 border border-white/10 shrink-0">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xl font-semibold">{title}</h2>
                  <p className="mt-1 text-brand-muted">{blurb}</p>

                  {/* Demo / directions per step */}
                  {key === "credit" && (
                    <div className="mt-4 grid gap-4 md:grid-cols-[1fr,280px]">
                      <div className="text-sm text-brand-muted">
                        <ol className="list-decimal list-inside space-y-1">
                          <li>
                            Click{" "}
                            <a
                              className="underline"
                              href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Check Your FICO
                            </a>{" "}
                            and create your account.
                          </li>
                          <li>Open the full report (3 bureaus) and choose “Save/Export as PDF”.</li>
                          <li>Keep the PDF ready — you’ll upload it on the Apply page.</li>
                        </ol>
                        <p className="mt-2">
                          <strong className="text-white">Important:</strong> Don’t send usernames or passwords.
                          For your safety, we only accept the PDF report.
                        </p>
                      </div>
                      <div className="relative aspect-[4/3] rounded-lg border border-white/10 overflow-hidden">
                        {/* swap placeholder with an actual screenshot later */}
                        <Image
                          src="/howitworks-credit.png"
                          alt="Download your full report as PDF"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  )}

                  {key === "docs" && (
                    <div className="mt-4 grid gap-3 text-sm text-brand-muted">
                      <div className="rounded-lg border border-white/10 p-4">
                        <p className="font-medium text-white">Typical documents</p>
                        <ul className="mt-2 list-disc list-inside space-y-1">
                          <li>Full credit report PDF (from step 1)</li>
                          <li>Government ID (driver’s license or passport)</li>
                          <li>
                            <span className="font-medium">Business funding:</span> last 3 months business bank
                            statements, EIN
                          </li>
                          <li>
                            <span className="font-medium">Personal funding:</span> pay stubs or income proof
                          </li>
                        </ul>
                      </div>
                      <div className="rounded-lg border border-white/10 p-4">
                        <p className="font-medium text-white">Tips to speed things up</p>
                        <ul className="mt-2 list-disc list-inside space-y-1">
                          <li>Make sure PDFs are readable (no photos of screens).</li>
                          <li>Name files clearly: <i>Lastname_Report.pdf</i>, <i>Lastname_ID.pdf</i></li>
                          <li>Keep total size under 10 MB for upload.</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {key === "apply" && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Link
                        href="/apply"
                        className="px-5 py-2.5 rounded-xl2 bg-brand-accent text-black font-medium shadow-soft"
                      >
                        Go to Application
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
                  )}

                  {key === "funding" && (
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      <div className="text-sm text-brand-muted">
                        <p className="font-medium text-white">What to expect</p>
                        <ul className="mt-2 list-disc list-inside space-y-1">
                          <li>We review and may request a quick clarification.</li>
                          <li>You’ll see options (terms, rates, amounts) if eligible.</li>
                          <li>Once accepted and finalized, funds disperse 24–72 hrs.</li>
                        </ul>
                      </div>
                      <div className="rounded-lg border border-white/10 p-4">
                        <div className="flex items-center gap-3">
                          <Wallet className="h-5 w-5" />
                          <p className="font-medium text-white">No upfront fees</p>
                        </div>
                        <p className="mt-1 text-sm text-brand-muted">
                          We’re transparent about costs. Any lender fees will be disclosed before you agree.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Complete step toggle */}
                  <button
                    onClick={() => toggle(key)}
                    className={`mt-4 inline-flex items-center gap-2 rounded-xl2 border px-3 py-1.5 text-sm ${
                      progress[key]
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                        : "border-white/15 hover:border-white/30 text-brand-muted"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {progress[key] ? "Marked as done" : "Mark this step done"}
                  </button>
                </div>
              </div>
            </motion.section>
          ))}

          {/* Safety + Credit Assistance */}
          <section className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-6">
            <h2 className="text-lg font-semibold">Credit Disclaimer & Safety</h2>
            <p className="mt-2 text-brand-muted">
              Minimum <b>600 FICO</b> is typically required. If you’re under 600, our Credit Assistance
              team can help you rebuild before applying again. Never send website logins — only the PDF report.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/credit-assistance"
                className="px-5 py-2.5 rounded-xl2 bg-brand-accent text-black font-medium shadow-soft"
              >
                Start Credit Assistance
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
          </section>
        </div>

        {/* Right: Sticky progress checklist */}
        <aside className="lg:sticky lg:top-24 h-max">
          <div className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-6">
            <p className="uppercase tracking-wider text-xs text-brand-muted">Your progress</p>
            <ul className="mt-3 space-y-2 text-sm">
              {steps.map(({ key, title }) => (
                <li key={key} className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                      progress[key]
                        ? "border-emerald-400/40 bg-emerald-400/20 text-emerald-300"
                        : "border-white/20 text-brand-muted"
                    }`}
                  >
                    {progress[key] ? "✓" : ""}
                  </span>
                  <span className={progress[key] ? "text-white" : "text-brand-muted"}>
                    {title.replace(/^\d\)\s/, "")}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid gap-2">
              <Link
                href="/apply"
                className="px-5 py-2.5 rounded-xl2 bg-brand-accent text-black font-medium shadow-soft text-center"
              >
                Apply Now
              </Link>
              <a
                href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl2 border border-white/20 hover:border-white/40 text-center"
              >
                Check Your FICO
              </a>
            </div>

            <p className="mt-4 text-xs text-brand-muted">
              Have questions? <Link href="/contact" className="underline">Contact us</Link> — real humans here.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
