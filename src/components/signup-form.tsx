"use client";

import { useState } from "react";

export function SignupForm() {
  const [inviteCode, setInviteCode] = useState("");
  const [result, setResult] = useState<{ username: string; code: string } | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ inviteCode }),
    });

    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      setError(body?.error ?? "Signup failed");
      setLoading(false);
      return;
    }

    const body = (await res.json().catch(() => null)) as
      | { username?: string; code?: string }
      | null;

    if (!body?.username || !body?.code) {
      setError("Signup succeeded but response was missing credentials");
      setLoading(false);
      return;
    }

    setResult({ username: body.username, code: body.code });
    setLoading(false);
  }

  if (result) {
    return (
      <div className="space-y-4">
        <div className="rounded-3xl border border-teal-500/30 bg-teal-500/10 p-5 text-zinc-100">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-200/80">
            Your login
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Color-animal
              </div>
              <div className="mt-2 text-lg font-semibold">{result.username}</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                6-digit code
              </div>
              <div className="mt-2 text-lg font-semibold tabular-nums">
                {result.code}
              </div>
            </div>
          </div>
          <div className="mt-3 text-xs text-zinc-300">
            Save these. You&apos;ll use them to log in.
          </div>
        </div>

        <a
          href="/login"
          className="inline-flex w-full items-center justify-center rounded-2xl bg-teal-500 px-5 py-3 text-sm font-semibold text-zinc-950 hover:opacity-90"
        >
          Continue to login
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
          Invite code
        </label>
        <input
          value={inviteCode}
          onChange={(e) => setInviteCode(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-white/10 bg-zinc-950/40 px-4 py-3 text-sm text-zinc-50 outline-none focus:border-teal-400/60"
          required
        />
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200">
        We&apos;ll generate a <span className="font-semibold">color-animal</span>{" "}
        username and a <span className="font-semibold">6-digit code</span> for
        you.
        <div className="mt-1 text-xs text-zinc-400">
          Save it—this is what you’ll use to log in.
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      ) : null}

      <button
        disabled={loading}
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-2xl bg-teal-500 px-5 py-3 text-sm font-semibold text-zinc-950 hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Creating…" : "Create account"}
      </button>
    </form>
  );
}
