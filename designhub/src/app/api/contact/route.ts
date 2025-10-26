import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  businessType?: string;
  message?: string;
  freeAudit?: string | boolean;
};

function isValidEmail(email: string): boolean {
  return /.+@.+\..+/.test(email);
}

export async function POST(req: Request) {
  try {
    const data = (await req.json()) as ContactPayload;
    if (!data.name || !data.email || !isValidEmail(data.email)) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    // Simulate processing (e.g., send email, store in DB)
    // In production, integrate with email/CRM provider.
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
