import { NextResponse } from "next/server";

type Body = { name?: string; email?: string; company?: string; topic?: string; message?: string };

// Demo endpoint: validates and acknowledges. Connect an email service or CRM here before going live.
export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 20) {
    return NextResponse.json({ ok: false, error: "Please complete the required fields." }, { status: 422 });
  }
  return NextResponse.json({ ok: true });
}
