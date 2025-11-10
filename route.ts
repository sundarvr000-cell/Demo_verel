import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(()=>null);
  if(!body) return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });

  // TODO: Integrate Resend or email service here.
  // For now, we just log to the server.
  console.log("ENQUIRY", body);

  return NextResponse.json({ ok: true });
}
