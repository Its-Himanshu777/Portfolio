import { NextResponse } from "next/server";
import { sendPortfolioEmail } from "@/lib/mailer";
import { validateContactPayload } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;

    if (!body) {
      return NextResponse.json(
        { ok: false, message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    // Silent honeypot check for automated bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          mode: "preview",
          message: "Message received.",
        },
        { status: 200 }
      );
    }

    const validation = validateContactPayload(body);

    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields.",
          errors: validation.errors,
        },
        { status: 422 }
      );
    }

    const result = await sendPortfolioEmail(validation.sanitized);

    return NextResponse.json(
      {
        ok: true,
        mode: result.mode,
        messageId: result.messageId,
        message:
          result.mode === "smtp"
            ? "Your message has been delivered via SMTP. I will reply shortly."
            : "Message validated in local preview mode (configure SMTP env vars to deliver live emails).",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Failed to send message through the mail server. Please try again later.",
      },
      { status: 502 }
    );
  }
}
