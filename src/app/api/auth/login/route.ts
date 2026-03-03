export const runtime = "nodejs";

import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { createUserSession, verifyPassword } from "@/lib/auth";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | { username?: string; code?: string }
    | null;

  const username = body?.username?.trim();
  const code = body?.code;

  if (!username || !code) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  if (!/^[0-9]{6}$/.test(code)) {
    return NextResponse.json({ error: "Invalid code" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) {
    return NextResponse.json({ error: "Invalid username or code" }, { status: 401 });
  }

  const ok = await verifyPassword(code, user.passwordHash);
  if (!ok) {
    return NextResponse.json({ error: "Invalid username or code" }, { status: 401 });
  }

  await createUserSession(user.id);
  return NextResponse.json({ ok: true });
}
