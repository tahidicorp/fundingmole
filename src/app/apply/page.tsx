"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

const Schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  type: z.enum(["Business", "Personal"]),
  amount: z.string().min(1),
  monthly: z.string().min(1),
  fico: z.enum(["Below 600", "600-649", "650-699", "700+"]),
  notes: z.string().optional(),
});

export default function Apply() {
  const { register, handleSubmit, watch, reset, formState: { errors, isSubmitting } } =
    useForm<z.infer<typeof Schema>>({ resolver: zodResolver(Schema), defaultValues: { type: "Business", fico: "600-649" } });

  const below600 = watch("fico") === "Below 600";

  async function onSubmit(values: z.infer<typeof Schema>) {
    const fd = new FormData();
    Object.entries(values).forEach(([k, v]) => fd.append(k, String(v)));
    const fileInput = document.getElementById("report") as HTMLInputElement | null;
    if (fileInput?.files) for (const f of fileInput.files) fd.append("files", f);

    const res = await fetch("/api/apply", { method: "POST", body: fd });
    if (res.ok) { alert("Thanks! We received your application."); reset(); if (fileInput) fileInput.value = ""; }
    else { const { error } = await res.json().catch(() => ({ error: "" })); alert(error || "Something went wrong."); }
  }

  if (below600) {
    return (
      <div className="container max-w-2xl py-10">
        <h1 className="text-3xl font-bold">Credit Assistance</h1>
        <p className="mt-3 text-brand-muted">Your FICO looks under 600. Let’s rebuild before applying.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/credit-assistance" className="px-5 py-2.5 rounded-xl2 bg-brand-accent text-black font-medium">Start Credit Assistance</Link>
          <a href="https://member.myscoreiq.com/get-fico-max.aspx?offercode=432139TL" target="_blank" rel="noopener noreferrer"
             className="px-5 py-2.5 rounded-xl2 border border-white/20">Check Your FICO</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-10">
      <h1 className="text-3xl font-bold">Apply Now</h1>
      <p className="mt-2 text-brand-muted text-sm">Upload your full credit report PDF (no logins or passwords).</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-5" encType="multipart/form-data">
        <input className="rounded-xl2 px-3 py-2 bg-[var(--brand-surface)] border border-white/10" placeholder="Full Name" {...register("fullName")} />
        <input type="email" className="rounded-xl2 px-3 py-2 bg-[var(--brand-surface)] border border-white/10" placeholder="Email" {...register("email")} />
        <input className="rounded-xl2 px-3 py-2 bg-[var(--brand-surface)] border border-white/10" placeholder="Phone" {...register("phone")} />

        <select className="rounded-xl2 px-3 py-2 bg-[var(--brand-surface)] border border-white/10" {...register("type")}>
          <option>Business</option><option>Personal</option>
        </select>

        <input className="rounded-xl2 px-3 py-2 bg-[var(--brand-surface)] border border-white/10" placeholder="Amount Needed (USD)" {...register("amount")} />
        <input className="rounded-xl2 px-3 py-2 bg-[var(--brand-surface)] border border-white/10" placeholder="Monthly Revenue / Income" {...register("monthly")} />

        <select className="rounded-xl2 px-3 py-2 bg-[var(--brand-surface)] border border-white/10" {...register("fico")}>
          <option>600-649</option><option>650-699</option><option>700+</option><option>Below 600</option>
        </select>

        <div>
          <label className="block text-sm text-brand-muted mb-1">Upload Credit Report (PDF)</label>
          <input id="report" name="files" type="file" accept="application/pdf" multiple className="block w-full text-sm" />
          <p className="text-xs text-brand-muted mt-1">Max 10MB total.</p>
        </div>

        <textarea className="rounded-xl2 px-3 py-2 bg-[var(--brand-surface)] border border-white/10" placeholder="Notes (optional)" {...register("notes")} />

        <label className="text-xs text-brand-muted"><input type="checkbox" required className="mr-2" /> I agree to the Terms and Privacy.</label>

        <button disabled={isSubmitting} className="px-6 py-3 rounded-xl2 bg-brand-accent text-black font-medium shadow-soft">
          {isSubmitting ? "Submitting..." : "See My Funding Options"}
        </button>
      </form>
    </div>
  );
}
