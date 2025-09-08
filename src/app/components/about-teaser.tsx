import Link from "next/link";
import Image from "next/image";

export default function AboutTeaser() {
  return (
    <div className="grid gap-6 md:grid-cols-[1.2fr,1fr] items-stretch">
      {/* Text block */}
      <div className="rounded-xl2 bg-white border border-[var(--brand-border)] shadow-soft p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-semibold text-[var(--brand-navy)]">
            About FundingMole
          </h3>
          <p className="mt-2 text-[var(--brand-navy)]">
            We’re a small, dedicated team matching people and businesses to lenders without
            the runaround. Real humans, transparent steps, and no upfront fees—ever.
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-[var(--brand-navy)]">
            <li>• Nationwide lender network</li>
            <li>• Personalized guidance (not one-size-fits-all)</li>
            <li>• Credit Assistance if you’re under 600</li>
          </ul>
        </div>

        {/* CTA row */}
        <div className="mt-6 flex gap-3">
          <Link href="/about" className="btn-page">
            Learn More
          </Link>
  
        </div>
      </div>

      {/* Image block */}
      <div className="relative rounded-xl2 border border-[var(--brand-border)] bg-white shadow-soft flex items-center justify-center p-4">
        <Image
          src="/badges.png"
          alt="Lender partners & happy clients"
          width={400}
          height={300}
          className="object-contain h-auto w-full"
        />
      </div>
    </div>
  );
}
