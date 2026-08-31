import { NextResponse } from "next/server";
import { Resend } from "resend";
import { validateContact } from "../../../lib/contact-schema";
import { profile } from "../../../data/profile";

export const runtime = "nodejs";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  const { success, data, errors } = validateContact(body);
  if (!success) {
    return NextResponse.json(
      { success: false, message: "Validation failed.", errors },
      { status: 422 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || profile.email;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  // If no Resend key is configured, accept the submission (dev/demo mode)
  // so the UI flow works without secrets. Swap in Formspree here if preferred.
  if (!apiKey) {
    return NextResponse.json({
      success: true,
      message:
        "Thanks! Your message was received (email delivery is disabled in demo mode).",
    });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject: `Portfolio contact from ${data.name}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
    });

    if (error) {
      return NextResponse.json(
        { success: false, message: "Failed to send message. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Thanks! Your message has been sent.",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
