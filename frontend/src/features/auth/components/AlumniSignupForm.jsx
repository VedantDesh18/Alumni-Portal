// src/features/auth/components/AlumniSignupForm.jsx
import { useState } from "react";
import {
  User,
  Mail,
  Link2,
  Building2,
  Briefcase,
  CalendarDays,
  BookOpen,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import AuthInput from "./AuthInput";

// ─── Static data ──────────────────────────────────────────────────────────────

const DEPARTMENTS = [
  "Computer Science & Engineering",
  "Information Technology",
  "Electronics & Communication",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering",
  "Chemical Engineering",
  "Biotechnology",
  "Data Science & AI",
  "MBA / Management",
  "Other",
];

const CURRENT_YEAR = new Date().getFullYear();
// Alumni graduated in the past — up to 40 years back
const GRAD_YEARS = Array.from(
  { length: 41 },
  (_, i) => CURRENT_YEAR - i
);

// ─── Shared sub-components ────────────────────────────────────────────────────

function EyeToggle({ visible, onToggle, label }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors duration-150 focus:outline-none"
      aria-label={label}
    >
      {visible ? (
        <EyeOff size={15} aria-hidden="true" />
      ) : (
        <Eye size={15} aria-hidden="true" />
      )}
    </button>
  );
}

function SubmitButton({ isLoading, label }) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className={[
        "w-full flex items-center justify-center gap-2.5",
        "py-3 px-6 rounded-xl",
        "text-sm font-semibold text-on-accent",
        "bg-accent",
        "hover:bg-accent-hover",
        "active:scale-[0.98] transition-all duration-200",
        "shadow-xl shadow-accent/20 hover:shadow-accent/35",
        "focus:outline-none focus:ring-2 focus:ring-accent/50",
        "focus:ring-offset-2 focus:ring-offset-[var(--ring-offset-bg)]",
        isLoading ? "opacity-60 cursor-not-allowed pointer-events-none" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {isLoading ? (
        <>
          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Creating Account…
        </>
      ) : (
        <>
          {label}
          <ArrowRight size={15} aria-hidden="true" />
        </>
      )}
    </button>
  );
}

function OrDivider() {
  return (
    <div className="flex items-center gap-3" role="separator">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[var(--border-default)] to-[var(--border-default)]" />
      <span className="text-[var(--text-muted)] text-xs font-medium px-1 select-none">OR</span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[var(--border-default)] to-[var(--border-default)]" />
    </div>
  );
}

// ─── AlumniSignupForm ─────────────────────────────────────────────────────────

/**
 * AlumniSignupForm — Glassmorphism card for alumni registration.
 *
 * Props:
 *  onSubmit   {function} - Called with form data object (TODO: wire to API)
 *  onBack     {function} - Resets role selection back to RoleSelector
 */
export default function AlumniSignupForm({ onSubmit, onBack }) {
  // ── Form state ────────────────────────────────────────────────────────────
  const [fields, setFields] = useState({
    fullName: "",
    email: "",
    linkedin: "",
    company: "",
    jobRole: "",
    graduationYear: "",
    department: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const set = (key) => (e) =>
    setFields((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: call onSubmit(fields) → authService.registerAlumni(fields)
    setTimeout(() => setIsLoading(false), 1800);
  };

  return (
    <div
      key="alumni-form"
      className="relative w-full"
      style={{ animation: "fadeUp 0.45s ease both" }}
    >
      {/* Outer gradient glow ring — sky blue tint for alumni */}
      <div
        className="absolute -inset-px rounded-2xl bg-gradient-to-br from-sky-400/12 via-transparent to-indigo-500/10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Glass card */}
      <div
        className="relative bg-[var(--bg-surface)] backdrop-blur-2xl border border-[var(--border-default)] rounded-2xl p-6 sm:p-8 space-y-6"
        style={{ boxShadow: "var(--shadow-card-lg)" }}
      >

        {/* ── Card header ────────────────────────────────────────────────── */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-sky-400/10 border border-sky-400/20 text-sky-400 text-[10px] font-semibold tracking-wider uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
              Alumni Registration
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-tight">
              Join as a Mentor
            </h2>
            <p className="text-[var(--text-secondary)] text-sm">
              Build your mentor profile and start making an impact.
            </p>
          </div>

          {/* Back button */}
          <button
            type="button"
            onClick={onBack}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] bg-[var(--bg-input)] border border-[var(--border-default)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-input-hover)] transition-all duration-200 focus:outline-none"
            aria-label="Go back to role selection"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            Back
          </button>
        </div>

        {/* ── Form ───────────────────────────────────────────────────────── */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5">

          {/* Row 1 — Full Name | Professional Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AuthInput
              id="a-fullName"
              label="Full Name"
              type="text"
              placeholder="Priya Sharma"
              value={fields.fullName}
              onChange={set("fullName")}
              icon={User}
              autoComplete="name"
            />
            <AuthInput
              id="a-email"
              label="Professional Email"
              type="email"
              placeholder="priya@company.com"
              value={fields.email}
              onChange={set("email")}
              icon={Mail}
              autoComplete="email"
            />
          </div>

          {/* Row 2 — LinkedIn URL | Company Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AuthInput
              id="a-linkedin"
              label="LinkedIn Profile URL"
              type="url"
              placeholder="linkedin.com/in/priya-sharma"
              value={fields.linkedin}
              onChange={set("linkedin")}
              icon={Link2}
              autoComplete="url"
            />
            <AuthInput
              id="a-company"
              label="Current Company"
              type="text"
              placeholder="e.g. Google, Amazon, Razorpay"
              value={fields.company}
              onChange={set("company")}
              icon={Building2}
              autoComplete="organization"
            />
          </div>

          {/* Row 3 — Job Role | Graduation Year */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AuthInput
              id="a-jobRole"
              label="Current Job Role"
              type="text"
              placeholder="e.g. Senior Software Engineer"
              value={fields.jobRole}
              onChange={set("jobRole")}
              icon={Briefcase}
              autoComplete="organization-title"
            />
            <AuthInput
              id="a-gradYear"
              label="Graduation Year"
              as="select"
              value={fields.graduationYear}
              onChange={set("graduationYear")}
              icon={CalendarDays}
            >
              <option value="" disabled>
                Select year
              </option>
              {GRAD_YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </AuthInput>
          </div>

          {/* Row 4 — Department (half-width on desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AuthInput
              id="a-department"
              label="Department / Stream"
              as="select"
              value={fields.department}
              onChange={set("department")}
              icon={BookOpen}
            >
              <option value="" disabled>
                Select department
              </option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </AuthInput>
            <div className="hidden sm:block" aria-hidden="true" />
          </div>

          {/* Row 5 — Password | Confirm Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AuthInput
              id="a-password"
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Min. 8 characters"
              value={fields.password}
              onChange={set("password")}
              icon={Lock}
              autoComplete="new-password"
              rightSlot={
                <EyeToggle
                  visible={showPassword}
                  onToggle={() => setShowPassword((v) => !v)}
                  label={showPassword ? "Hide password" : "Show password"}
                />
              }
            />
            <AuthInput
              id="a-confirmPassword"
              label="Confirm Password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Re-enter password"
              value={fields.confirmPassword}
              onChange={set("confirmPassword")}
              icon={Lock}
              autoComplete="new-password"
              rightSlot={
                <EyeToggle
                  visible={showConfirmPassword}
                  onToggle={() => setShowConfirmPassword((v) => !v)}
                  label={showConfirmPassword ? "Hide password" : "Show password"}
                />
              }
            />
          </div>

          {/* Terms */}
          <p className="text-[var(--text-muted)] text-xs leading-relaxed">
            By creating an account you agree to our{" "}
            <a href="/terms" className="text-accent/80 hover:text-accent-hover transition-colors">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/privacy" className="text-accent/80 hover:text-accent-hover transition-colors">
              Privacy Policy
            </a>
            . Alumni profiles are reviewed before going live.
          </p>

          {/* Submit */}
          <SubmitButton isLoading={isLoading} label="Create Alumni Account" />
        </form>

        {/* ── OR + Google ─────────────────────────────────────────────────── */}
        <OrDivider />

        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 py-3 px-6 rounded-xl text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-input)] border border-[var(--border-default)] hover:bg-[var(--bg-input-hover)] hover:border-[var(--border-hover)] active:scale-[0.98] transition-all duration-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-accent/10 focus:ring-offset-2 focus:ring-offset-[var(--ring-offset-bg)]"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Sign up with Google
        </button>

        {/* ── Login redirect ──────────────────────────────────────────────── */}
        <p className="text-center text-[var(--text-muted)] text-xs">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-accent hover:text-accent-hover font-semibold transition-colors duration-150 focus:outline-none focus:underline"
          >
            Sign in →
          </a>
        </p>
      </div>
    </div>
  );
}
