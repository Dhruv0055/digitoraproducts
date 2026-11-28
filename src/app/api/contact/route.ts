import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { inquirySchema } from "@/lib/inquirySchema";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many inquiries sent from this connection. Please wait a few minutes or email digitoraproducts@gmail.com directly.",
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            parsed.error.issues[0]?.message ||
            "Please check your form fields and try again.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.websiteUrl && data.websiteUrl.length > 0) {
      return NextResponse.json(
        { success: false, message: "Invalid submission." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.CONTACT_TO_EMAIL || "digitoraproducts@gmail.com";
    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;

    let delivered = false;

    if (smtpHost && smtpUser && smtpPass && toEmail) {
      const port = Number(process.env.SMTP_PORT || 587);
      const secure = process.env.SMTP_SECURE === "true";

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const fromEmail =
        process.env.CONTACT_FROM_EMAIL || `DIGITORA Website <${smtpUser}>`;

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: data.email,
        subject: `New DIGITORA Project Inquiry from ${data.fullName}`,
        text: [
          `Name: ${data.fullName}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Company: ${data.companyName || "Not provided"}`,
          `Services: ${data.services.join(", ")}`,
          `Estimated Budget (${data.currency}): ${data.budget || "Not sure yet"}`,
          "",
          "Project Details:",
          data.description,
        ].join("\n"),
      });

      delivered = true;
    }

    if (webhookUrl) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (process.env.INQUIRY_WEBHOOK_SECRET) {
        headers["x-webhook-secret"] = process.env.INQUIRY_WEBHOOK_SECRET;
      }

      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          source: "digitora-website",
          submittedAt: new Date().toISOString(),
          ...data,
        }),
      });

      if (!webhookResponse.ok) {
        throw new Error(`Webhook responded with ${webhookResponse.status}`);
      }

      delivered = true;
    }

    if (!delivered) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Email delivery is not configured on this server yet. Please email digitoraproducts@gmail.com or message us on WhatsApp.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you. Your inquiry has been sent to DIGITORA and we will reply shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "We could not send your inquiry right now. Please email digitoraproducts@gmail.com or message us on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
