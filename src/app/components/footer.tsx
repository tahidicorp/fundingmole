import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  const nav = [
    { label: "Home", href: "/" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Services", href: "/services" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Apply Now", href: "/apply", accent: true },
  ];

  const legal = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Credit Disclaimer", href: "/credit-disclaimer" },
  ];

  return (
    <footer className="mt-16 bg-[var(--brand-navy)] border-t border-white/10 text-white">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand block */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/logo-Photoroom.png"
                alt="FundingMole"
                width={36}
                height={36}
                className="h-9 w-auto"
              />
              <span className="sr-only">FundingMole</span>
            </Link>

            <p className="mt-3 text-xs text-white/80 max-w-sm leading-relaxed">
              Fast, flexible funding without the hassle. Transparent steps, no upfront fees.
            </p>

            {/* Contact + Socials (small size) */}
            <div className="mt-3 space-y-1 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <Mail className="h-3 w-3" />
                <a href="mailto:support@fundingmole.com" className="underline hover:text-white">
                  support@fundingmole.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3 w-3" />
                <span>Serving All 50 States</span>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="rounded-xl2 border border-white/20 p-1.5 hover:border-white/40"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <nav>
            <p className="text-xs uppercase tracking-wider text-white/60">Navigation</p>
            <ul className="mt-2 space-y-1">
              {nav.map((l) => (
                <li key={l.label}>
                  {l.accent ? (
                    <Link
                      href={l.href}
                      className="inline-flex items-center gap-2 text-xs font-medium"
                    >
                      <span className="rounded-full bg-[var(--brand-yellow)] px-2 py-0.5 text-[var(--brand-navy)]">
                        {l.label}
                      </span>
                    </Link>
                  ) : (
                    <Link href={l.href} className="text-xs text-white/80 hover:text-white">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav>
            <p className="text-xs uppercase tracking-wider text-white/60">Legal</p>
            <ul className="mt-2 space-y-1">
              {legal.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-xs text-white/80 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 border-t border-white/10 pt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-[11px] text-white/70">
          <p>© {year} FundingMole. All rights reserved.</p>
          <p>This site does not constitute a commitment to lend.</p>
        </div>
      </div>
    </footer>
  );
}
