import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";
import monarchLogo from "@/assets/monarch-logo-horizontal.png";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [{ title: "CMS Admin Login — The Monarch Advisors" }],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!supabase) {
      setError("Supabase environment variables are not configured yet.");
      return;
    }
    setLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    navigate({ to: "/admin" });
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-4 text-zinc-100">
      <div className="w-full max-w-md rounded-lg border border-white/10 bg-[#111114] p-8 shadow-2xl">
        <Link className="inline-block" to="/">
          <img alt="The Monarch Advisors" className="h-9 w-auto" src={monarchLogo} />
        </Link>
        <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
          Institutional CMS
        </p>
        <h1 className="mt-2 font-serif text-2xl font-medium text-zinc-100">
          Admin Console Sign In
        </h1>

        {!isSupabaseConfigured && (
          <div className="mt-4 rounded border border-gold/40 bg-gold/10 p-3 text-xs text-gold-light">
            Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to{" "}
            <code>.env.local</code> / Vercel to enable authentication.
          </div>
        )}

        {error && (
          <div className="mt-4 rounded border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
            {error}
          </div>
        )}

        <form className="mt-6 space-y-4" onSubmit={handleLogin}>
          <div>
            <label
              className="mb-1.5 block text-[11px] uppercase tracking-wider text-zinc-400"
              htmlFor="admin-email"
            >
              Admin Email
            </label>
            <input
              className="w-full rounded border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-zinc-100 focus:border-gold focus:outline-none"
              id="admin-email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@monarchadvisors.com"
              required
              type="email"
              value={email}
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-[11px] uppercase tracking-wider text-zinc-400"
              htmlFor="admin-password"
            >
              Password
            </label>
            <div className="relative">
              <input
                className="w-full rounded border border-white/10 bg-obsidian py-2.5 pr-10 pl-3.5 text-sm text-zinc-100 focus:border-gold focus:outline-none"
                id="admin-password"
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                type={showPassword ? "text" : "password"}
                value={password}
              />
              <button
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-zinc-500 transition-colors hover:text-gold"
                onClick={() => setShowPassword((prev) => !prev)}
                title={showPassword ? "Hide password" : "Show password"}
                type="button"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <button
            className="btn-gold-gradient w-full cursor-pointer rounded px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-obsidian disabled:opacity-50"
            disabled={loading}
            type="submit"
          >
            {loading ? "Authenticating..." : "Sign In to CMS →"}
          </button>
        </form>

        <div className="mt-6 border-t border-white/10 pt-4 text-center">
          <Link className="text-xs text-zinc-400 hover:text-gold-light" to="/">
            ← Return to Public Site
          </Link>
        </div>
      </div>
    </div>
  );
}
