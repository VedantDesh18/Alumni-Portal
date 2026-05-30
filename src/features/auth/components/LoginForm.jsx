// src/features/auth/components/LoginForm.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight, GraduationCap } from "lucide-react";
import AuthInput from "./AuthInput";
import SocialLoginButton, { GoogleIcon } from "./SocialLoginButton";

// ─── Sub-components (private to LoginForm) ───────────────────────────────────

/** Gradient submit button with built-in loading spinner state */
function SubmitButton({ isLoading }) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className={[
        "w-full flex items-center justify-center gap-2.5",
        "py-3 px-6 rounded-xl",
        "text-sm font-semibold text-slate-950",
        "bg-gradient-to-r from-amber-400 to-orange-400",
        "hover:from-amber-300 hover:to-orange-300",
        "active:scale-[0.98]",
        "transition-all duration-200",
        "shadow-xl shadow-amber-500/20 hover:shadow-amber-500/35",
        "focus:outline-none focus:ring-2 focus:ring-amber-400/50",
        "focus:ring-offset-2 focus:ring-offset-slate-900",
        isLoading
          ? "disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:shadow-amber-500/20"
          : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin w-4 h-4 text-slate-950"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Signing in…
        </>
      ) : (
        <>
          Sign In
          <ArrowRight size={15} aria-hidden="true" />
        </>
      )}
    </button>
  );
}

/** Amber/gold custom checkbox with animated check mark */
function RememberMe({ checked, onChange }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <div className="relative flex-shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only peer"
          aria-label="Remember me for 30 days"
        />
        {/* Custom checkbox box */}
        <div className="w-4 h-4 rounded border border-white/15 bg-slate-800/60 peer-checked:bg-gradient-to-br peer-checked:from-amber-400 peer-checked:to-orange-400 peer-checked:border-transparent transition-all duration-200 flex items-center justify-center">
          {checked && (
            <svg
              width="9"
              height="7"
              viewBox="0 0 9 7"
              fill="none"
              aria-hidden="true"
              className="text-slate-950"
            >
              <path
                d="M1 3.5L3.5 6L8 1"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>
      <span className="text-slate-400 text-xs group-hover:text-slate-200 transition-colors duration-150 select-none">
        Remember me for 30 days
      </span>
    </label>
  );
}

/** Gradient line OR divider */
function OrDivider() {
  return (
    <div className="flex items-center gap-3" role="separator" aria-label="or">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/8 to-white/8" />
      <span className="text-slate-500 text-xs font-medium px-1 flex-shrink-0 select-none">
        OR
      </span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-white/8 to-white/8" />
    </div>
  );
}

/** Mobile-only logo rendered inside the card panel */
function MobileLogo() {
  return (
    <div className="absolute top-5 left-5 flex items-center gap-2 lg:hidden" aria-label="AlmaConnect">
      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
        <GraduationCap size={14} className="text-white" aria-hidden="true" />
      </div>
      <span className="font-serif text-base font-bold text-white">
        Alma<span className="text-amber-400">Connect</span>
      </span>
    </div>
  );
}

// ─── LoginForm ────────────────────────────────────────────────────────────────

/**
 * LoginForm — Glassmorphism card containing all login UI and local state.
 *
 * Props:
 *  onSubmit       {function} - Called with { email, password, rememberMe }
 *                              TODO: wire to auth service
 *  onGoogleLogin  {function} - Called on Google OAuth button click
 *                              TODO: wire to Google OAuth
 */
export default function LoginForm({ onSubmit, onGoogleLogin }) {
  // ── Local form state ──────────────────────────────────────────────────────
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Stub — replace with real call:
    // onSubmit?.({ email, password, rememberMe });
    setTimeout(() => setIsLoading(false), 1500);
  };

  const handleGoogleLogin = () => {
    // Stub — replace with real OAuth call:
    onGoogleLogin?.();
  };

  // Password toggle right slot
  const passwordToggle = (
    <button
      type="button"
      onClick={() => setShowPassword((v) => !v)}
      className="text-slate-500 hover:text-slate-300 transition-colors duration-150 focus:outline-none"
      aria-label={showPassword ? "Hide password" : "Show password"}
    >
      {showPassword ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
    </button>
  );

  return (
    <div
      className="relative w-full max-w-md"
      style={{ animation: "fadeUp 0.55s 0.1s ease both" }}
    >
      {/* Mobile logo */}
      <MobileLogo />

      {/* Outer gradient glow ring */}
      <div
        className="absolute -inset-px rounded-2xl bg-gradient-to-br from-amber-400/15 via-transparent to-indigo-500/10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Glass card */}
      <div className="relative bg-slate-900/70 backdrop-blur-2xl border border-white/8 rounded-2xl shadow-2xl shadow-black/50 p-7 sm:p-9 space-y-7">

        {/* ── Card header ────────────────────────────────────────────────── */}
        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
            Welcome Back
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Sign in to continue your mentorship journey.
          </p>
        </div>

        {/* ── Form ───────────────────────────────────────────────────────── */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <AuthInput
            id="email"
            label="Email Address"
            type="email"
            placeholder="you@college.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={Mail}
            autoComplete="email"
          />

          <AuthInput
            id="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={Lock}
            autoComplete="current-password"
            rightSlot={passwordToggle}
          />

          {/* Remember me + Forgot password row */}
          <div className="flex items-center justify-between pt-0.5">
            <RememberMe
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <Link
              to="/forgot-password"
              className="text-amber-400/80 hover:text-amber-300 text-xs font-medium transition-colors duration-150 focus:outline-none focus:underline"
            >
              Forgot password?
            </Link>
          </div>

          <SubmitButton isLoading={isLoading} />
        </form>

        {/* ── OR divider ─────────────────────────────────────────────────── */}
        <OrDivider />

        {/* ── Google SSO ─────────────────────────────────────────────────── */}
        <SocialLoginButton
          icon={<GoogleIcon size={18} />}
          label="Continue with Google"
          onClick={handleGoogleLogin}
        />

        {/* ── Sign-up redirect ───────────────────────────────────────────── */}
        <p className="text-center text-slate-500 text-xs leading-relaxed">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-amber-400 hover:text-amber-300 font-semibold transition-colors duration-150 focus:outline-none focus:underline"
          >
            Create one free →
          </Link>
        </p>
      </div>
    </div>
  );
}
