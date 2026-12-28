import { NextResponse } from "next/server";
import { isSmtpConfigured } from "@/lib/mailer";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
      smtpConfigured: isSmtpConfigured(),
    },
    { status: 200 }
  );
}
