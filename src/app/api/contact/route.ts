import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const {
    name,
    email,
    phone,
    freightType,
    departureCity,
    deliveryCity,
    incoterms,
    weight,
    height,
    width,
    length,
    serviceOption,
  } = body as Record<string, string>;

  if (!name?.trim() || !email?.trim()) {
    return NextResponse.json(
      { error: "Name and email are required." },
      { status: 400 },
    );
  }

  const emailRegex =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@(([^<>()[\]\\.,;:\s@"]+\.)+[^<>()[\]\\.,;:\s@"]{2,})$/i;
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { error: "A valid email address is required." },
      { status: 400 },
    );
  }

  const html = `
    <h2>New enquiry from ${name} via website</h2>
    <table cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
      <tr><td><strong>Name</strong></td><td>${name}</td></tr>
      <tr><td><strong>Email</strong></td><td>${email}</td></tr>
      <tr><td><strong>Phone</strong></td><td>${phone || "—"}</td></tr>
      <tr><td><strong>Freight Type</strong></td><td>${freightType || "—"}</td></tr>
      <tr><td><strong>Departure City</strong></td><td>${departureCity || "—"}</td></tr>
      <tr><td><strong>Delivery City</strong></td><td>${deliveryCity || "—"}</td></tr>
      <tr><td><strong>Incoterms</strong></td><td>${incoterms || "—"}</td></tr>
      <tr><td><strong>Weight</strong></td><td>${weight || "—"}</td></tr>
      <tr><td><strong>Dimensions (H×W×L)</strong></td><td>${height || "—"} × ${width || "—"} × ${length || "—"}</td></tr>
      <tr><td><strong>Service Option</strong></td><td>${serviceOption || "—"}</td></tr>
    </table>
  `;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL as string,
      to: process.env.CONTACT_TO_EMAIL as string,
      replyTo: email,
      subject: `New enquiry from ${name} via website`,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact] Resend error:", err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 },
    );
  }
}
