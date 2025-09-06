"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft gradient + grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60rem 30rem at 80% -10%, rgba(242,135,5,0.18) 0%, rgba(242,135,5,0) 60%)",
        }}
      />
      <div className="absolute inset-0 opacity-[0.07] mix-blend-soft-light"
           style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%224%22 height=%224%22><rect width=%224%22 height=%224%22 fill=%22%23000%22/><circle cx=%222%22 cy=%222%22 r=%221%22 fill=%22%23fff%22/></svg>')" }} />

      <div className="container relative z-10 grid gap-12 py-20 md:grid-cols-2 md:py-28">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full border border-white/15 px-3 py-1 text-xs text-brand-muted">
            FundingMole • Nationwide lender network
          </span>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight">
            Fast, Flexible Business & Personal Funding — Without the Hassle
          </h1>
          <p className="mt-5 max-w-xl text-lg text-brand-muted">
            Get funded today with options for both personal and business loans — starting at{" "}
            <span className="text-white font-semibold">600 FICO</span>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/how-it-works"
              className="px-6 py-3 rounded-xl2 bg-brand-accent text-black font-medium shadow-soft"
            >
              Learn How It Works → Apply
            </Link>
            <a
              href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl2 border border-white/20 hover:border-white/40"
            >
              Check Your FICO
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-brand-muted">
            <li>• Soft credit checks</li>
            <li>• Up to $500K</li>
            <li>• 24–72 hr funding</li>
            <li>• No upfront fees</li>
          </ul>
        </motion.div>

        {/* Visual (swap the image later) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="relative"
        >
          {/* Replace /hero-collage.png with your brand collage */}
          <div className="relative aspect-[4/3] rounded-2xl border border-white/10 bg-[var(--brand-surface)] shadow-soft overflow-hidden">
            <Image
              src="/hero-collage.png"
              alt="FundingMole — customers getting funded"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
              priority
            />
          </div>
          {/* subtle floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="absolute -bottom-6 -right-4 rounded-xl2 bg-black/40 backdrop-blur border border-white/10 px-4 py-3"
          >
            <p className="text-sm">Average review</p>
            <p className="text-lg font-bold">4.9★</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
