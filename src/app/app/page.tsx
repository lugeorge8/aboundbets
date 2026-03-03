import Link from "next/link";

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";

function usd(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export default async function AppHomePage() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-50">
        <div className="mx-auto w-full max-w-3xl px-5 py-16">
          <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-8">
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              aboundbets
            </div>
            <div className="mt-2 text-2xl font-semibold">You’re not logged in</div>
            <div className="mt-4 flex gap-2">
              <Link
                href="/login"
                className="rounded-full bg-teal-500 px-5 py-2.5 text-sm font-semibold text-zinc-950"
              >
                Log in
              </Link>
              <Link
                href="/"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-zinc-200"
              >
                Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const bal = process.env.DATABASE_URL
    ? await prisma.balance.findUnique({ where: { userId: user.id } })
    : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <header className="border-b border-white/10 bg-black/40 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              aboundbets
            </div>
            <div className="mt-1 text-xl font-semibold tracking-tight">
              App
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-200 hover:bg-white/10"
            >
              Admin
            </Link>
            <form
              action={async () => {
                "use server";
                const { clearSession } = await import("@/lib/auth");
                await clearSession();
              }}
            >
              <button
                className="rounded-full bg-teal-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:opacity-90"
                type="submit"
              >
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 py-12">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              User
            </div>
            <div className="mt-2 text-lg font-semibold">@{user.username}</div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Balance
            </div>
            <div className="mt-2 text-lg font-semibold">
              {usd(Number(bal?.available ?? 0))}
            </div>
            <div className="mt-1 text-xs text-zinc-400">
              Mock USD. +$100k on signup, +$100k monthly.
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-6">
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Markets
            </div>
            <div className="mt-2 text-sm text-zinc-300">
              Next: create/trade/resolve.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
