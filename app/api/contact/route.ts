import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Resend } from "resend";
import * as z from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10),
  recaptchaToken: z.string().optional(),
});

// Configure constants
const RATE_LIMIT_COUNT = 5; // Max 5 messages
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // per 1 hour

export async function POST(request: Request) {
  // Extract client IP address
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "127.0.0.1";

  try {
    const body = await request.json();
    const validatedData = contactSchema.parse(body);
    const { name, email, subject, message, recaptchaToken } = validatedData;

    // 1. IP-Based Rate Limiting Check
    const now = new Date();
    try {
      const rateLimit = await db.rateLimit.findUnique({
        where: { ip },
      });

      if (rateLimit) {
        if (now < rateLimit.resetAt) {
          if (rateLimit.requests >= RATE_LIMIT_COUNT) {
            return NextResponse.json(
              { error: "Too many messages. Please try again in an hour." },
              { status: 429 }
            );
          }
          // Increment requests
          await db.rateLimit.update({
            where: { ip },
            data: { requests: { increment: 1 } },
          });
        } else {
          // Reset window
          await db.rateLimit.update({
            where: { ip },
            data: {
              requests: 1,
              resetAt: new Date(now.getTime() + RATE_LIMIT_WINDOW_MS),
            },
          });
        }
      } else {
        // Create rate limit tracker
        await db.rateLimit.create({
          data: {
            ip,
            requests: 1,
            resetAt: new Date(now.getTime() + RATE_LIMIT_WINDOW_MS),
          },
        });
      }
    } catch (dbErr) {
      // If DATABASE_URL is not set/invalid and running in dummy mode,
      // it will throw. We log and proceed for dev ease, but write a console warning.
      console.warn("Prisma rate limiter skipped. Check DATABASE_URL connection.", dbErr);
    }

    // 2. Google reCAPTCHA v3 Validation
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    if (recaptchaSecret && !recaptchaSecret.includes("placeholder")) {
      if (!recaptchaToken) {
        return NextResponse.json({ error: "Missing security captcha token." }, { status: 400 });
      }

      try {
        const verifyRes = await fetch(
          `https://www.google.com/recaptcha/api/siteverify?secret=${recaptchaSecret}&response=${recaptchaToken}`,
          { method: "POST" }
        );
        const verifyData = await verifyRes.json();

        if (!verifyData.success || verifyData.score < 0.5) {
          return NextResponse.json(
            { error: "Security check failed. You appear to be a bot." },
            { status: 400 }
          );
        }
      } catch (err) {
        console.error("reCAPTCHA validation request failed:", err);
        // Do not block submission on google outage
      }
    } else {
      console.log("reCAPTCHA validation skipped (no secret key configured).");
    }

    // 3. Save message in Database
    let savedMessage = null;
    try {
      savedMessage = await db.contactMessage.create({
        data: {
          name,
          email,
          subject,
          message,
          ipAddress: ip,
        },
      });
    } catch (dbErr) {
      console.warn("Could not save contact message to database:", dbErr);
      // For testing, let's keep going if database is unconfigured.
      // If db fails in production, we should return an error.
      if (process.env.NODE_ENV === "production") {
        return NextResponse.json(
          { error: "Database error. Could not record message." },
          { status: 500 }
        );
      }
    }

    // 4. Send Email Alert via Resend
    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_EMAIL_RECIPIENT || "qmian2117@gmail.com";

    if (resendApiKey && !resendApiKey.includes("placeholder")) {
      try {
        const resend = new Resend(resendApiKey);
        await resend.emails.send({
          from: "Portfolio Contact Form <onboarding@resend.dev>",
          to: recipientEmail,
          subject: `Portfolio: ${subject}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #333;">
              <h2>New Message from your Portfolio</h2>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;"/>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Subject:</strong> ${subject}</p>
              <p><strong>IP:</strong> ${ip}</p>
              <p><strong>Date:</strong> ${now.toLocaleString()}</p>
              <div style="background-color: #f9f9f9; padding: 15px; border-radius: 8px; border-left: 4px solid #6366f1; margin-top: 20px;">
                <p style="white-space: pre-wrap; margin: 0;">${message}</p>
              </div>
            </div>
          `,
        });
        console.log(`Notification email sent to ${recipientEmail}`);
      } catch (emailErr) {
        console.error("Resend email delivery failed:", emailErr);
        // Do not fail the client request if the message is already saved in DB
      }
    } else {
      console.log("Email notification skipped (no Resend API key configured).");
      // Log message details in terminal during dev
      console.log(`--- DEV MODE MESSAGE DETAILS ---`);
      console.log(`From: ${name} (${email})`);
      console.log(`Subject: ${subject}`);
      console.log(`Message: ${message}`);
      console.log(`---------------------------------`);
    }

    return NextResponse.json({
      success: true,
      message: "Message recorded successfully.",
      data: savedMessage || { name, email, subject, message },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0].message }, { status: 400 });
    }
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
