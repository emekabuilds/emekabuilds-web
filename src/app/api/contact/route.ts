import { NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  service: string;
  description: string;
  budget?: string;
  contactMethod: string;
  website?: string; // Honeypot field
  startedAt?: number; // Bot-speed check
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;

    // Silent honeypot trap for automated spam bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, delivered: true });
    }

    // Reject instant automated submissions (< 1.2s)
    if (typeof body.startedAt === "number" && Date.now() - body.startedAt < 1200) {
      return NextResponse.json(
        { error: "Please take a moment to review your enquiry before submitting." },
        { status: 429 }
      );
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const company = body.company?.trim() ?? "";
    const service = body.service?.trim() ?? "";
    const description = body.description?.trim() ?? "";
    const budget = body.budget?.trim() ?? "";
    const contactMethod = body.contactMethod?.trim() ?? "Email";

    if (!name || !email || !service || !description) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (description.length < 15) {
      return NextResponse.json(
        { error: "Please share a brief overview of your project (at least 15 characters)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "emekabuilds3@gmail.com";

    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Emeka Builds Website <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `New Project Enquiry: ${service} — ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Company: ${company || "Not provided"}`,
            `Service Required: ${service}`,
            `Budget Range: ${budget || "Not specified"}`,
            `Preferred Contact Method: ${contactMethod}`,
            "",
            "Project Description:",
            description,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend delivery failed:", errText);
        return NextResponse.json(
          { error: "Unable to send enquiry right now. Please email emekabuilds3@gmail.com directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, delivered: true });
    }

    console.info("[EmekaBuilds Contact Enquiry]", {
      name,
      email,
      company,
      service,
      budget,
      contactMethod,
      description,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true, delivered: false });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
