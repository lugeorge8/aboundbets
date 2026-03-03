import Link from "next/link";

import { SignupForm } from "@/components/signup-form";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto flex min-h-screen w-full max-w-lg flex-col justify-center px-5 py-16">
        <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-8 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
            aboundbets
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Create account
          </h1>
          <p className="mt-2 text-sm leading-6 text-zinc-300">
            Invite-only. We generate a color-animal username + 6-digit login
            code. New accounts start with <strong>$100,000</strong> mock USD.
          </p>

          <div className="mt-8">
            <SignupForm />
          </div>

          <div className="mt-8 text-sm text-zinc-300">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-teal-300 underline">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
