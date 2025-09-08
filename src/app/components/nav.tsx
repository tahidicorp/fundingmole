"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[rgba(255,255,255,0.1)] bg-[var(--brand-navy)]">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo / Brand */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo-Photoroom.png"
            alt="FundingMole Logo"
            width={40}
            height={40}
            priority
            className="h-10 w-auto"
          />
          <span className="sr-only">FundingMole</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative text-sm transition-colors ${
                  active ? "text-white" : "text-white/80 hover:text-white"
                }`}
              >
                {l.label}
                {active && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[var(--brand-yellow)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl2 border border-white text-white bg-[var(--brand-navy)] text-sm hover:bg-white hover:text-[var(--brand-navy)] transition"
          >
            Check FICO
          </a>
          <Link
            href="/apply"
            className="px-4 py-2 rounded-xl2 bg-[var(--brand-yellow)] text-[var(--brand-navy)] font-medium text-sm shadow-soft hover:brightness-95 transition"
          >
            Apply Now
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden inline-flex items-center justify-center rounded-xl2 border border-white/20 px-3 py-2 text-white"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-lg">☰</span>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[var(--brand-navy)]">
          <div className="container py-3 flex flex-col gap-2">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`py-2 text-sm ${
                    active ? "text-white" : "text-white/80 hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <div className="mt-2 flex gap-2">
              <a
                href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2 rounded-xl2 border border-white text-white bg-[var(--brand-navy)] text-center text-sm hover:bg-white hover:text-[var(--brand-navy)] transition"
              >
                Check FICO
              </a>
              <Link
                href="/apply"
                onClick={() => setOpen(false)}
                className="flex-1 px-4 py-2 rounded-xl2 bg-[var(--brand-yellow)] text-[var(--brand-navy)] text-center text-sm font-medium hover:brightness-95 transition"
              >
                Apply
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
