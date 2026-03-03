export const runtime = "nodejs";

import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { createUserSession, hashPassword } from "@/lib/auth";
import { randomHandle, randomSixDigitCode } from "@/lib/handle";

const STARTING_CASH = 100_000;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | { inviteCode?: string }
    | null;

  const inviteCode = body?.inviteCode?.trim();

  if (!inviteCode) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const invite = await prisma.inviteCode.findUnique({
    where: { code: inviteCode },
  });
  if (!invite) {
    return NextResponse.json({ error: "Invalid invite code" }, { status: 403 });
  }
  if (invite.usedAt) {
    return NextResponse.json({ error: "Invite code already used" }, { status: 403 });
  }

  // Generate a friendly handle + 6-digit code
  const code = randomSixDigitCode();
  const passwordHash = await hashPassword(code);

  try {
    type Tx = {
      user: {
        create: typeof prisma.user.create;
        findUnique: typeof prisma.user.findUnique;
      };
      inviteCode: { update: typeof prisma.inviteCode.update };
      balance: { create: typeof prisma.balance.create };
      ledgerEntry: { create: typeof prisma.ledgerEntry.create };
    };

    const user = await prisma.$transaction(async (tx: Tx) => {
      // ensure unique handle
      let username = randomHandle();
      for (let i = 0; i < 8; i++) {
        const exists = await tx.user.findUnique({ where: { username } });
        if (!exists) break;
        username = randomHandle();
      }

      const created = await tx.user.create({
        data: { username, passwordHash },
      });

      await tx.inviteCode.update({
        where: { id: invite.id },
        data: { usedAt: new Date(), usedByUserId: created.id },
      });

      await tx.balance.create({
        data: { userId: created.id, currency: "USD", available: STARTING_CASH },
      });

      await tx.ledgerEntry.create({
        data: {
          userId: created.id,
          type: "SIGNUP_BONUS",
          amount: STARTING_CASH,
          memo: "Signup bonus",
        },
      });

      return created;
    });

    await createUserSession(user.id);
    return NextResponse.json({ ok: true, username: user.username, code });
  } catch {
    return NextResponse.json({ error: "Signup failed" }, { status: 500 });
  }
}
