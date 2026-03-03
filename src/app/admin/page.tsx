import Link from "next/link";

import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const markets = process.env.DATABASE_URL
    ? await prisma.market.findMany({
        orderBy: { createdAt: "desc" },
        take: 25,
      })
    : [];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <header className="border-b border-white/10 bg-black/40 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              aboundbets
            </div>
            <div className="mt-1 text-xl font-semibold tracking-tight">
              Admin
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/app"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-200 hover:bg-white/10"
            >
              Back to app
            </Link>
            <form
              action={async () => {
                "use server";
                const { clearAdminAuthed } = await import("@/lib/admin-auth");
                await clearAdminAuthed();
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
        <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-6">
          <div className="text-sm font-semibold">Markets</div>
          <div className="mt-2 text-sm text-zinc-300">
            Resolution UI coming next. For now this lists markets.
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                <tr>
                  <th className="px-4 py-3">Question</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Close time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {markets.length ? (
                  markets.map((m: { id: string; question: string; status: string; closeTime: Date }) => (
                    <tr key={m.id} className="hover:bg-white/5">
                      <td className="px-4 py-4 font-semibold text-zinc-50">
                        {m.question}
                      </td>
                      <td className="px-4 py-4 text-zinc-200">{m.status}</td>
                      <td className="px-4 py-4 text-zinc-200">
                        {new Date(m.closeTime).toLocaleString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="px-4 py-6 text-zinc-400" colSpan={3}>
                      No markets yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
