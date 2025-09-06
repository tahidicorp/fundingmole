import Link from "next/link";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-5">
      <h3 className="font-semibold text-lg">{title}</h3>
      <div className="mt-3 text-brand-muted">{children}</div>
    </div>
  );
}

export default function Services() {
  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Funding Options</h1>
      <p className="mt-2 text-brand-muted max-w-2xl">
        Choose from business and personal funding products. Minimum 600 FICO. If you’re below 600,
        visit <Link className="underline" href="/credit-assistance">Credit Assistance</Link>.
      </p>

      {/* Business funding */}
      <section className="mt-10">
        <h2 className="text-2xl md:text-3xl font-bold">Business Funding</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card title="MCAs">
            Flexible working-capital based on receivables. Fast decisions; higher factor rates.
          </Card>
          <Card title="SBA Loans">
            Government-backed terms; longer timelines; strong docs & underwriting.
          </Card>
          <Card title="Business Loans">
            Term loans for growth, inventory, or expansion; fixed payments.
          </Card>
          <Card title="Lines of Credit">
            Draw when needed; pay interest on what you use; revolving access.
          </Card>
          <Card title="Business Credit Cards">
            Separate business spend; build business credit; rewards potential.
          </Card>
          <Card title="Equipment Financing">
            Purchase or lease equipment with predictable payments.
          </Card>
          <Card title="Merchant Accounts">
            Accept card payments reliably with settlement options.
          </Card>
        </div>
        <p className="mt-4 text-sm text-brand-muted">
          <span className="font-medium text-white">Requirements:</span> EIN, 3+ months in business bank
          statements, 600+ FICO.
        </p>
      </section>

      {/* Personal funding */}
      <section className="mt-12">
        <h2 className="text-2xl md:text-3xl font-bold">Personal Funding</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card title="Personal Loans">Fixed-rate installment loans based on income & credit.</Card>
          <Card title="Credit Cards">Revolving lines for everyday or balance transfers.</Card>
          <Card title="Auto Loans">Purchase or refinance vehicles with competitive rates.</Card>
          <Card title="Boat Loans">Specialty financing for marine purchases.</Card>
          <Card title="Home Loans">Purchase or refinance (subject to state & lender availability).</Card>
        </div>
      </section>

      {/* Coaching & packages */}
      <section className="mt-12">
        <h2 className="text-2xl md:text-3xl font-bold">Coaching & Builder Packages</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-6">
            <h3 className="font-semibold text-lg">Consultation & 90-Day Plan</h3>
            <p className="mt-2 text-brand-muted">
              Business and personal financial plans to get funding-ready.
            </p>
            <p className="mt-4 text-white"><span className="text-brand-muted">Fee:</span> <b>$250</b></p>
            <ul className="mt-4 text-brand-muted list-disc list-inside text-sm">
              <li>Score analysis & goal setting</li>
              <li>Debt/utilization strategy</li>
              <li>Milestone check-ins</li>
            </ul>
          </div>

          <div className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-6">
            <h3 className="font-semibold text-lg">Business Builder — DIY</h3>
            <p className="mt-2 text-brand-muted">
              We provide EIN + step-by-step guide to register your business yourself.
            </p>
            <p className="mt-4 text-white"><span className="text-brand-muted">Price:</span> <b>$250</b></p>
            <ul className="mt-4 text-brand-muted list-disc list-inside text-sm">
              <li>EIN issuance</li>
              <li>Registration checklist</li>
              <li>Basic compliance pointers</li>
            </ul>
          </div>

          <div className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-6">
            <h3 className="font-semibold text-lg">Business Builder — Full Service</h3>
            <p className="mt-2 text-brand-muted">
              We handle EIN, registration, and a basic business website.
            </p>
            <p className="mt-4 text-white"><span className="text-brand-muted">Price:</span> <b>$1500</b></p>
            <ul className="mt-4 text-brand-muted list-disc list-inside text-sm">
              <li>EIN + state registration</li>
              <li>Domain & DNS setup help</li>
              <li>One-page website (Next.js)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="mt-12 flex flex-wrap gap-4">
        <Link href="/apply" className="px-6 py-3 rounded-xl2 bg-brand-accent text-black font-medium shadow-soft">
          See What You Qualify For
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

      {/* small note */}
      <p className="mt-6 text-xs text-brand-muted">
        Products, limits, and timelines depend on lender review and your documentation. No upfront fees.
      </p>
    </div>
  );
}
