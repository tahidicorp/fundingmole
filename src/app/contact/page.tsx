"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

 const res = await fetch("/api/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});
if (res.ok) {
  setStatus("✅ Thanks! Your message has been sent.");
  setForm({ name: "", email: "", message: "" });
} else {
  const { error } = await res.json().catch(() => ({ error: "" }));
  setStatus(error || "❌ Something went wrong. Please try again.");
}

  }

  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">We’re Here to Help</h1>
      <p className="mt-2 text-brand-muted max-w-2xl">
        Email us at <a className="underline" href="mailto:support@fundingmole.com">support@fundingmole.com</a> or use the form below.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {/* Contact form */}
        <form onSubmit={onSubmit} className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-6 grid gap-4">
          <div>
            <label className="block text-sm text-brand-muted mb-1">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              required
              className="w-full rounded-xl2 px-3 py-2 bg-[#111827] border border-white/10"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-sm text-brand-muted mb-1">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              required
              className="w-full rounded-xl2 px-3 py-2 bg-[#111827] border border-white/10"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm text-brand-muted mb-1">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              required
              className="w-full rounded-xl2 px-3 py-2 bg-[#111827] border border-white/10 h-36"
              placeholder="How can we help?"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded-xl2 bg-brand-accent text-black font-medium shadow-soft disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
          {status && (
            <p className="text-sm">
              {status.startsWith("✅") ? (
                <span className="text-green-400">{status}</span>
              ) : (
                <span className="text-red-400">{status}</span>
              )}
            </p>
          )}
        </form>

        {/* Sidebar info */}
        <div className="rounded-xl2 bg-[var(--brand-surface)] border border-white/10 p-6">
          <h2 className="text-xl font-semibold">Contact Info</h2>
          <div className="mt-3 space-y-2 text-brand-muted">
            <div>Email: <a className="underline" href="mailto:support@fundingmole.com">support@fundingmole.com</a></div>
            <div>Hours: Mon–Fri 9:00–18:00</div>
            <div>Coverage: National Funding Network — Serving All 50 States</div>
          </div>

          <h3 className="mt-6 font-semibold text-white">Quick Links</h3>
          <div className="mt-3 flex gap-3">
            <a href="/apply" className="px-4 py-2 rounded-xl2 bg-brand-accent text-black font-medium shadow-soft">Apply Now</a>
            <a
              href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl2 border border-white/20 hover:border-white/40"
            >
              Check FICO
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
