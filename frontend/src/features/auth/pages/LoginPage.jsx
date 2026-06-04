import { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Star,
  Users,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import ThemeToggle from "@shared/components/ThemeToggle";

// ─── Tiny reusable primitives ────────────────────────────────────────────────

function InputField({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon: Icon,
  rightSlot,
  autoComplete,
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-[var(--text-label)] uppercase tracking-wider"
      >
        {label}
      </label>
      <div className="relative group">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-accent transition-colors duration-200 pointer-events-none">
            <Icon size={16} />
          </div>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`
            w-full bg-[var(--bg-input)] border border-[var(--border-default)] rounded-xl text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]
            transition-all duration-200
            focus:outline-none focus:border-accent/50 focus:bg-[var(--bg-input-focus)]
            focus:ring-2 focus:ring-accent/10
            hover:border-[var(--border-hover)] hover:bg-[var(--bg-input-hover)]
            ${Icon ? "pl-10" : "pl-4"}
            ${rightSlot ? "pr-12" : "pr-4"}
            py-3
          `}
        />
        {rightSlot && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2">{rightSlot}</div>
        )}
      </div>
    </div>
  );
}

// ─── Left panel decorative chips ─────────────────────────────────────────────

const LEFT_STATS = [
  {
    icon: Users,
    label: "12k+ Active Mentors",
    color: "text-accent",
    bg: "bg-accent/10 border-accent/20",
  },
  {
    icon: TrendingUp,
    label: "85% Placement Rate",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10 border-emerald-400/20",
  },
  {
    icon: Star,
    label: "4.9 / 5 Rating",
    color: "text-sky-400",
    bg: "bg-sky-400/10 border-sky-400/20",
  },
];

const TESTIMONIAL = {
  quote:
    "AlmaConnect changed my career trajectory completely. My mentor's referral landed me at Google.",
  name: "Arjun Mehta",
  role: "SDE-2 @ Google",
  avatar: "AM",
  avatarBg: "from-sky-400 to-blue-600",
};

// ─── Google icon (SVG — not in lucide) ───────────────────────────────────────

function GoogleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

// ─── Main Page Component ──────────────────────────────────────────────────────

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: wire to auth service
    setTimeout(() => setIsLoading(false), 1500);
  };

  const handleGoogleLogin = () => {
    // TODO: wire to Google OAuth
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex font-sans antialiased overflow-hidden transition-colors duration-300">
      {/* ── Theme Toggle (floating) ─────────────────────────────────────── */}
      <div className="fixed top-5 right-5 z-50" style={{ animation: "fadeUp 0.5s 0.6s ease both" }}>
        <ThemeToggle />
      </div>

      {/* ── LEFT PANEL (desktop only) ─────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[54%] xl:w-[58%] relative flex-col justify-between p-12 xl:p-16 overflow-hidden">
        {/* Ambient background blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-[var(--blob-amber)] rounded-full blur-[130px]" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[var(--blob-orange)] rounded-full blur-[110px]" />
          <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-[var(--blob-indigo)] rounded-full blur-[100px]" />
          {/* Subtle dot-grid texture */}
          <div
            className="absolute inset-0"
            style={{
              opacity: "var(--dot-opacity)",
              backgroundImage:
                `radial-gradient(circle, var(--dot-color) 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
            }}
          />
          {/* Diagonal rule line */}
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(255,255,255,0.15) 0.5px, transparent 0.5px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        {/* Top — Logo */}
        <div
          className="relative z-10 flex items-center gap-3"
          style={{ animation: "fadeUp 0.5s ease both" }}
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center shadow-xl shadow-accent/30">
            <GraduationCap size={18} className="text-white" />
          </div>
          <span className="font-serif text-xl font-bold text-[var(--text-primary)] tracking-tight">
            Alma<span className="text-accent">Connect</span>
          </span>
        </div>

        {/* Centre — hero copy */}
        <div className="relative z-10 space-y-8 max-w-lg">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold tracking-widest uppercase"
            style={{ animation: "fadeUp 0.55s 0.1s ease both" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Welcome back
          </div>

          {/* Headline */}
          <div style={{ animation: "fadeUp 0.6s 0.2s ease both" }}>
            <h1 className="font-serif text-4xl xl:text-5xl font-bold text-[var(--text-primary)] leading-[1.08] tracking-tight">
              Your mentor is{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-hover">
                waiting
              </span>{" "}
              for you.
            </h1>
          </div>

          {/* Sub-copy */}
          <p
            className="text-[var(--text-secondary)] text-lg leading-relaxed font-light max-w-sm"
            style={{ animation: "fadeUp 0.6s 0.3s ease both" }}
          >
            Pick up right where you left off. Sessions, referrals, and career
            milestones — all in one place.
          </p>

          {/* Stat chips */}
          <div
            className="flex flex-wrap gap-2.5"
            style={{ animation: "fadeUp 0.6s 0.4s ease both" }}
          >
            {LEFT_STATS.map(({ icon: Icon, label, color, bg }) => (
              <div
                key={label}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border backdrop-blur-sm text-xs font-semibold ${color} ${bg}`}
              >
                <Icon size={13} />
                {label}
              </div>
            ))}
          </div>

          {/* Testimonial card */}
          <div
            className="relative rounded-2xl bg-[var(--bg-surface)] backdrop-blur-md border border-[var(--border-default)] p-5 max-w-sm"
            style={{
              animation: "fadeUp 0.65s 0.5s ease both",
              boxShadow: "var(--shadow-card-lg)",
            }}
          >
            {/* Quote icon */}
            <div className="absolute -top-3 -left-1 text-[var(--text-muted)] opacity-40">
              <svg width="28" height="22" viewBox="0 0 28 22" fill="currentColor">
                <path d="M0 22V13.364C0 9.773 1.068 6.81 3.205 4.477 5.341 2.144 8.295.682 12.068 0l1.023 2.045C10.682 2.727 8.795 3.818 7.659 5.364 6.523 6.864 5.955 8.59 5.955 10.545H11V22H0zm17 0V13.364c0-3.59 1.068-6.554 3.205-8.887C22.341 2.144 25.295.682 29.068 0L30.09 2.045c-2.409.682-4.295 1.773-5.432 3.319C23.523 6.864 22.955 8.59 22.955 10.545H28V22H17z" />
              </svg>
            </div>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4 pl-2">
              {TESTIMONIAL.quote}
            </p>
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full bg-gradient-to-br ${TESTIMONIAL.avatarBg} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
              >
                {TESTIMONIAL.avatar}
              </div>
              <div>
                <p className="text-[var(--text-primary)] text-sm font-semibold">{TESTIMONIAL.name}</p>
                <p className="text-[var(--text-muted)] text-xs">{TESTIMONIAL.role}</p>
              </div>
              <div className="ml-auto flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={11} className="fill-accent text-accent" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom — trust badge */}
        <div
          className="relative z-10 flex items-center gap-2.5"
          style={{ animation: "fadeUp 0.65s 0.6s ease both" }}
        >
          <ShieldCheck size={16} className="text-emerald-400" />
          <p className="text-[var(--text-muted)] text-xs">
            256-bit encrypted · SOC 2 compliant · Trusted by 50,000+ students
          </p>
        </div>
      </div>

      {/* ── RIGHT PANEL ────────────────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-5 sm:p-8 lg:p-12 relative">
        {/* Subtle right-side ambient glow */}
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[var(--blob-amber)] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[var(--blob-indigo)] rounded-full blur-[100px] pointer-events-none" />

        {/* Mobile logo — only visible < lg */}
        <div className="absolute top-5 left-5 flex items-center gap-2 lg:hidden">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center">
            <GraduationCap size={14} className="text-white" />
          </div>
          <span className="font-serif text-base font-bold text-[var(--text-primary)]">
            Alma<span className="text-accent">Connect</span>
          </span>
        </div>

        {/* Glass login card */}
        <div
          className="relative w-full max-w-md"
          style={{ animation: "fadeUp 0.55s 0.1s ease both" }}
        >
          {/* Outer glow ring */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/15 via-transparent to-indigo-500/10 pointer-events-none" />

          <div
            className="relative bg-[var(--bg-surface)] backdrop-blur-2xl border border-[var(--border-default)] rounded-2xl p-7 sm:p-9 space-y-7"
            style={{ boxShadow: "var(--shadow-card-lg)" }}
          >
            {/* Card header */}
            <div className="space-y-1.5">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
                Welcome Back
              </h2>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                Sign in to continue your mentorship journey.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <InputField
                id="email"
                label="Email Address"
                type="email"
                placeholder="you@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={Mail}
                autoComplete="email"
              />

              <InputField
                id="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={Lock}
                autoComplete="current-password"
                rightSlot={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors duration-150 focus:outline-none"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                }
              />

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-4 h-4 rounded border border-[var(--border-hover)] bg-[var(--bg-input)] peer-checked:bg-accent peer-checked:border-transparent transition-all duration-200 flex items-center justify-center">
                      {rememberMe && (
                        <svg
                          width="9"
                          height="7"
                          viewBox="0 0 9 7"
                          fill="none"
                          className="text-on-accent"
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
                  <span className="text-[var(--text-secondary)] text-xs group-hover:text-[var(--text-primary)] transition-colors duration-150 select-none">
                    Remember me for 30 days
                  </span>
                </label>

                <Link
                  to="/forgot-password"
                  className="text-accent/80 hover:text-accent-hover text-xs font-medium transition-colors duration-150 focus:outline-none focus:underline"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Primary CTA */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2.5 py-3 px-6 rounded-xl text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover active:scale-[0.98] transition-all duration-200 shadow-xl shadow-accent/20 hover:shadow-accent/35 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-accent/20 disabled:active:scale-100 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-[var(--ring-offset-bg)]"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin w-4 h-4 text-slate-950"
                      viewBox="0 0 24 24"
                      fill="none"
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
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>

            {/* ── OR Divider ─────────────────────────────────────────────── */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[var(--border-default)] to-[var(--border-default)]" />
              <span className="text-[var(--text-muted)] text-xs font-medium px-1 flex-shrink-0">OR</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[var(--border-default)] to-[var(--border-default)]" />
            </div>

            {/* Google SSO */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 py-3 px-6 rounded-xl text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-input)] border border-[var(--border-default)] hover:bg-[var(--bg-input-hover)] hover:border-[var(--border-hover)] active:scale-[0.98] transition-all duration-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-accent/10 focus:ring-offset-2 focus:ring-offset-[var(--ring-offset-bg)]"
            >
              <GoogleIcon size={18} />
              Continue with Google
            </button>

            {/* Sign-up redirect */}
            <p className="text-center text-[var(--text-muted)] text-xs leading-relaxed">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-accent hover:text-accent-hover font-semibold transition-colors duration-150 focus:outline-none focus:underline"
              >
                Create one free →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
