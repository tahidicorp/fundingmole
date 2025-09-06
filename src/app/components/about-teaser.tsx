import Link from "next/link";
import Image from "next/image";

export default function AboutTeaser() {
  return (
    <div className="grid gap-6 md:grid-cols-[1.2fr,1fr]">
      <div className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-6">
        <h3 className="text-xl font-semibold">About FundingMole</h3>
        <p className="mt-2 text-brand-muted">
          We’re a small, dedicated team matching people and businesses to lenders without the runaround.
          Real humans, transparent steps, and no upfront fees—ever.
        </p>
        <ul className="mt-4 grid gap-2 text-sm text-brand-muted">
          <li>• Nationwide lender network</li>
          <li>• Personalized guidance (not one-size-fits-all)</li>
          <li>• Credit Assistance if you’re under 600</li>
        </ul>
        <Link href="/about" className="inline-block mt-4 underline underline-offset-4">
          Learn more about us
        </Link>
      </div>

      <div className="relative rounded-xl2 border border-white/10 overflow-hidden bg-black/30">
        {/* Replace /badges.png with partner/press badges or a team photo */}
        <Image src="/badges.png" alt="Lender partners & happy clients" fill className="object-cover" />
      </div>
    </div>
  );
}
