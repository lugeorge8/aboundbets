import Link from "next/link";

import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto flex min-h-screen w-full max-w-lg flex-col justify-center px-5 py-16">
        <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-8 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
            aboundbets
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Log in</h1>
          <p className="mt-2 text-sm leading-6 text-zinc-300">
            Color-animal + 6-digit code.
          </p>

          <div className="mt-8">
            <LoginForm />
          </div>

          <div className="mt-8 text-sm text-zinc-300">
            Need an invite? Ask the admin.
          </div>
          <div className="mt-2 text-sm text-zinc-300">
            Have an invite code?{" "}
            <Link
              href="/signup"
              className="font-semibold text-teal-300 underline"
            >
              Create account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
