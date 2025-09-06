export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mailer";

const MAX_TOTAL_SIZE = 10 * 1024 * 1024; // 10MB

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const fields = Object.fromEntries(form.entries());
    const safe = (v: unknown) => String(v ?? "").replace(/[<>]/g, "");

    const html = `
      <h2>New Funding Application</h2>
      <p><b>Name:</b> ${safe(fields.fullName)}</p>
      <p><b>Email:</b> ${safe(fields.email)}</p>
      <p><b>Phone:</b> ${safe(fields.phone)}</p>
      <p><b>Type:</b> ${safe(fields.type)}</p>
      <p><b>Amount:</b> ${safe(fields.amount)}</p>
      <p><b>Monthly:</b> ${safe(fields.monthly)}</p>
      <p><b>FICO Range:</b> ${safe(fields.fico)}</p>
      <p><b>Notes:</b> ${safe(fields.notes)}</p>
    `;

    const files = form.getAll("files");
    let total = 0;
    const attachments: { filename: string; content: Buffer; contentType?: string }[] = [];

    for (const entry of files) {
      if (!(entry instanceof File)) continue;
      const buf = Buffer.from(await entry.arrayBuffer());
      total += buf.length;
      if (total > MAX_TOTAL_SIZE) {
        return NextResponse.json({ error: "Attachments exceed 10MB total" }, { status: 413 });
      }
      attachments.push({ filename: entry.name || "attachment.pdf", content: buf, contentType: entry.type });
    }

    await sendMail({ subject: `Funding Application — ${safe(fields.fullName)}`, html, attachments });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to submit application." }, { status: 500 });
  }
}
