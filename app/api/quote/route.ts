import { NextResponse } from "next/server";

/**
 * Quote form endpoint.
 * Validates the payload and returns { ok: true }.
 *
 * TODO: connect a real destination before launch, for example:
 *  - send an email with Resend / Nodemailer
 *  - append to Google Sheets / Airtable / a CRM
 *  - post to a WhatsApp Business API or Slack webhook
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").replace(/\D/g, "");
  const email = String(body.email ?? "").trim();
  const city = String(body.city ?? "").trim();

  if (name.length < 2 || phone.length < 10 || !/^\S+@\S+\.\S+$/.test(email) || city.length < 2) {
    return NextResponse.json({ ok: false, error: "Please check the form fields." }, { status: 422 });
  }

  // Replace this log with your integration.
  console.log("[quote request]", {
    name,
    phone,
    email,
    city,
    projectType: body.projectType,
    budget: body.budget,
    message: body.message,
  });

  return NextResponse.json({ ok: true });
}
