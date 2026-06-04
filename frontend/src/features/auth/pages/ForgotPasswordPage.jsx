import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowRight, ArrowLeft, GraduationCap, ShieldCheck } from "lucide-react";
import ThemeToggle from "@shared/components/ThemeToggle";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: wire to auth service
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] font-sans antialiased relative flex items-center justify-center p-5 sm:p-8 transition-colors duration-300">
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-[var(--blob-amber)] rounded-full blur-[130px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[var(--blob-indigo)] rounded-full blur-[100px]" />
      </div>

      {/* Theme Toggle */}
      <div className="fixed top-5 right-5 z-50" style={{ animation: "fadeUp 0.5s 0.6s ease both" }}>
        <ThemeToggle />
      </div>

      {/* Mobile logo */}
      <div className="absolute top-5 left-5 flex items-center gap-2" style={{ animation: "fadeUp 0.5s ease both" }}>
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center">
          <GraduationCap size={14} className="text-white" />
        </div>
        <span className="font-serif text-base font-bold text-[var(--text-primary)]">
          Alma<span className="text-accent">Connect</span>
        </span>
      </div>

      {/* Card */}
      <div
        className="relative w-full max-w-md"
        style={{ animation: "fadeUp 0.55s 0.1s ease both" }}
      >
        {/* Outer glow ring */}
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/15 via-transparent to-indigo-500/10 pointer-events-none" />

        <div
          className="relative bg-[var(--bg-surface)] backdrop-blur-2xl border border-[var(--border-default)] rounded-2xl p-7 sm:p-9 space-y-6"
          style={{ boxShadow: "var(--shadow-card-lg)" }}
        >
          {/* Header */}
          <div className="space-y-1.5">
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
              Reset Password
            </h1>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              Enter your email and we'll send you a secure reset link.
            </p>
          </div>

          {isSent ? (
            /* ── Success state ───────────────────────────────────────────── */
            <div
              className="rounded-xl bg-emerald-400/10 border border-emerald-400/20 p-5 text-center space-y-3"
              style={{ animation: "fadeUp 0.4s ease both" }}
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-400/20 flex items-center justify-center">
                <ShieldCheck size={22} className="text-emerald-400" />
              </div>
              <p className="text-[var(--text-primary)] text-sm font-semibold">
                Check your inbox
              </p>
              <p className="text-[var(--text-secondary)] text-xs leading-relaxed max-w-xs mx-auto">
                We've sent a password reset link to <span className="font-medium text-[var(--text-primary)]">{email}</span>.
                It may take a minute to arrive.
              </p>
              <button
                type="button"
                onClick={() => setIsSent(false)}
                className="text-accent hover:text-accent-hover text-xs font-semibold transition-colors"
              >
                Didn't receive it? Try again →
              </button>
            </div>
          ) : (
            /* ── Form ────────────────────────────────────────────────────── */
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-1.5">
                <label
                   htmlFor="forgot-email"
                   className="block text-xs font-semibold text-[var(--text-label)] uppercase tracking-wider"
                >
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-accent transition-colors duration-200 pointer-events-none">
                    <Mail size={16} />
                  </div>
                  <input
                    id="forgot-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu"
                    autoComplete="email"
                    className="w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] pl-10 pr-4 py-3 transition-all duration-200 focus:outline-none focus:border-accent/50 focus:bg-[var(--bg-input-focus)] focus:ring-2 focus:ring-accent/10 hover:border-[var(--border-hover)] hover:bg-[var(--bg-input-hover)]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2.5 py-3 px-6 rounded-xl text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover active:scale-[0.98] transition-all duration-200 shadow-xl shadow-accent/20 hover:shadow-accent/35 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-[var(--ring-offset-bg)]"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-on-accent" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>
                    Send Reset Link
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Back to login */}
          <p className="text-center text-[var(--text-muted)] text-xs leading-relaxed">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover font-semibold transition-colors duration-150 focus:outline-none focus:underline"
            >
              <ArrowLeft size={12} />
              Back to Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Trust footer */}
      <div className="absolute bottom-5 flex items-center gap-2">
        <ShieldCheck size={13} className="text-emerald-400" />
        <p className="text-[var(--text-muted)] text-xs">
          256-bit encrypted · SOC 2 compliant
        </p>
      </div>
    </div>
  );
}
