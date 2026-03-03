import { AdminLoginForm } from "@/components/admin-login-form";

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto flex min-h-screen w-full max-w-lg flex-col justify-center px-5 py-16">
        <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-8 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
            aboundbets
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Admin panel
          </h1>
          <p className="mt-2 text-sm leading-6 text-zinc-300">
            Password-only login (no username).
          </p>

          <div className="mt-8">
            <AdminLoginForm />
          </div>

          <div className="mt-8 text-xs text-zinc-400">
            Set <code>ADMIN_PASSWORD</code> in env.
          </div>
        </div>
      </div>
    </div>
  );
}
