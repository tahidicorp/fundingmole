export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();
    const safe = (v: unknown) => String(v ?? "").replace(/[<>]/g, "");

    await sendMail({
      subject: `Contact — ${safe(name)} <${safe(email)}>`,
      html: `
        <h2>New Contact Message</h2>
        <p><b>Name:</b> ${safe(name)}</p>
        <p><b>Email:</b> ${safe(email)}</p>
        <p style="white-space:pre-wrap"><b>Message:</b><br/>${safe(message)}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
