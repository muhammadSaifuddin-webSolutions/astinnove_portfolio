import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function clean(value: FormDataEntryValue | null, max: number) {
  return String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/<[^>]*>/g, "")
    .trim()
    .slice(0, max);
}

export async function POST(request: Request) {
  const form = await request.formData();

  if (clean(form.get("website"), 100)) {
    return NextResponse.json({ ok: true, message: "Thank you!" });
  }

  const ts = Number(form.get("ts") ?? 0);
  if (ts > 0 && Date.now() - ts < 3000) {
    return NextResponse.json({ ok: true, message: "Thank you!" });
  }

  const name = clean(form.get("name"), 100);
  const email = clean(form.get("email"), 150);
  const phone = clean(form.get("phone"), 40);
  const organization = clean(form.get("organization"), 150);
  const inquiry = clean(form.get("inquiry"), 100);
  const subject = clean(form.get("subject"), 200);
  const attachment = form.get("attachment");
  const attachmentName =
    attachment instanceof File && attachment.name ? clean(attachment.name, 180) : "";
  const message = String(form.get("message") ?? "")
    .replace(/<[^>]*>/g, "")
    .trim()
    .slice(0, 5000);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !emailOk || !subject || !message) {
    return NextResponse.json(
      { ok: false, message: "Please fill in all required fields with a valid email address." },
      { status: 400 },
    );
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.MAIL_TO || "info@astinnov.com";
  const fromName = process.env.MAIL_FROM_NAME || "AstInnov Website";

  if (!host || !user || !pass) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "The contact form is not configured yet. Please email us at info@astinnov.com or call +92 340 9876341.",
      },
      { status: 503 },
    );
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const secure = (process.env.SMTP_SECURE || "true") !== "false";

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const body = [
      "New message from the AstInnov website contact form",
      "-".repeat(50),
      `Name:          ${name}`,
      `Email:         ${email}`,
      `Phone:         ${phone || "-"}`,
      `Organization:  ${organization || "-"}`,
      `Inquiry Type:  ${inquiry}`,
      `Subject:       ${subject}`,
      `Attachment:    ${attachmentName || "-"}`,
      "-".repeat(50),
      "",
      message,
    ].join("\n");

    await transporter.sendMail({
      from: `"${fromName}" <${user}>`,
      to,
      replyTo: `"${name}" <${email}>`,
      subject: `[AstInnov Website] ${subject}`,
      text: body,
    });

    return NextResponse.json({
      ok: true,
      message: "Thank you! Your message has been sent. We will get back to you shortly.",
    });
  } catch (error) {
    console.error("AstInnov contact form:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Sorry, the message could not be sent right now. Please email us at info@astinnov.com or call +92 340 9876341.",
      },
      { status: 500 },
    );
  }
}
