import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <header className="border-b border-white/10 bg-black/40 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              aboundbets
            </div>
            <div className="mt-1 text-xl font-semibold tracking-tight">
              Friend-group prediction markets
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="#"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-200 hover:bg-white/10"
            >
              Log in (soon)
            </Link>
            <Link
              href="#"
              className="rounded-full bg-teal-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:opacity-90"
            >
              Create market (soon)
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-300/80">
              Vibe
            </div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              PolyMarket, but for your group chat.
            </h1>
            <p className="mt-5 text-base leading-7 text-zinc-300">
              Make markets with friends, trade play-money shares, and settle on
              a clear resolution rule. Keep it fun, transparent, and
              drama-free.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-6">
                <div className="text-sm font-semibold">Markets</div>
                <div className="mt-2 text-sm text-zinc-300">
                  Binary markets (Yes/No) with clear resolution criteria.
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-6">
                <div className="text-sm font-semibold">Trading</div>
                <div className="mt-2 text-sm text-zinc-300">
                  Buy/sell shares with an automated market maker (AMM).
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-6">
                <div className="text-sm font-semibold">Leaderboards</div>
                <div className="mt-2 text-sm text-zinc-300">
                  Track P/L and bragging rights over time.
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-6">
                <div className="text-sm font-semibold">Settlement</div>
                <div className="mt-2 text-sm text-zinc-300">
                  Admin resolves markets with an audit trail + receipts.
                </div>
              </div>
            </div>

            <div className="mt-10 text-xs text-zinc-400">
              Note: private friend-group use; no real money.
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-7">
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              MVP plan
            </div>
            <div className="mt-2 text-2xl font-semibold tracking-tight">
              What we’ll build first
            </div>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-zinc-300">
              <li>Login + invite-only groups</li>
              <li>Create market (question, rules, close time)</li>
              <li>Trade shares (simple AMM)</li>
              <li>Resolve market + payout</li>
              <li>Portfolio + leaderboard</li>
            </ol>
          </div>
        </div>
      </main>
    </div>
  );
}
