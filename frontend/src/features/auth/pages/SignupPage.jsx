// src/features/auth/pages/SignupPage.jsx
import { useState, useRef, useEffect } from "react";
import { GraduationCap, ShieldCheck } from "lucide-react";
import RoleSelector      from "../components/RoleSelector";
import StudentSignupForm from "../components/StudentSignupForm";
import AlumniSignupForm  from "../components/AlumniSignupForm";
import ThemeToggle       from "@shared/components/ThemeToggle";

// ─── Auth stub handlers (swap for real service calls) ─────────────────────────

const handleStudentSubmit = (data) => {
  // TODO: authService.registerStudent(data)
  console.log("Student signup →", data);
};

const handleAlumniSubmit = (data) => {
  // TODO: authService.registerAlumni(data)
  console.log("Alumni signup →", data);
};

// ─── Ambient background (matches LoginPage exactly) ───────────────────────────

function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-[var(--blob-amber)] rounded-full blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[var(--blob-orange)] rounded-full blur-[120px]" />
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-[var(--blob-indigo)] rounded-full blur-[110px]" />
      {/* Dot-grid texture */}
      <div
        className="absolute inset-0"
        style={{
          opacity: "var(--dot-opacity)",
          backgroundImage:
            `radial-gradient(circle, var(--dot-color) 1px, transparent 1px)`,
          backgroundSize: "36px 36px",
        }}
      />
    </div>
  );
}

// ─── Page header (logo + headline) ───────────────────────────────────────────

function PageHeader({ hasRole }) {
  return (
    <div
      className="text-center space-y-3 mb-8"
      style={{ animation: "fadeUp 0.5s ease both" }}
    >
      {/* Mobile logo */}
      <a
        href="/"
        className="inline-flex items-center gap-2.5 mb-2 group"
        aria-label="AlmaConnect home"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center shadow-lg shadow-accent/25 group-hover:shadow-accent/40 transition-shadow">
          <GraduationCap size={16} className="text-white" aria-hidden="true" />
        </div>
        <span className="font-serif text-lg font-bold text-[var(--text-primary)] tracking-tight">
          Alma<span className="text-accent">Connect</span>
        </span>
      </a>

      <h1
        className="font-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight tracking-tight"
        style={{ animation: "fadeUp 0.52s 0.07s ease both" }}
      >
        {hasRole ? "Complete Your Profile" : "Create Your Account"}
      </h1>

      <p
        className="text-[var(--text-secondary)] text-sm max-w-sm mx-auto leading-relaxed"
        style={{ animation: "fadeUp 0.54s 0.12s ease both" }}
      >
        {hasRole
          ? "Fill in your details to get started on AlmaConnect."
          : "Join thousands of students and alumni building real careers together."}
      </p>
    </div>
  );
}

// ─── Progress stepper ────────────────────────────────────────────────────────

function ProgressStepper({ step }) {
  const steps = ["Choose Role", "Your Details"];
  return (
    <div
      className="flex items-center justify-center gap-2 mb-6"
      aria-label={`Step ${step + 1} of ${steps.length}: ${steps[step]}`}
      style={{ animation: "fadeUp 0.5s 0.05s ease both" }}
    >
      {steps.map((label, i) => {
        const isActive = i === step;
        const isDone = i < step;
        return (
          <div key={label} className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div
                className={[
                  "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300",
                  isDone
                    ? "bg-accent text-on-accent"
                    : isActive
                    ? "bg-accent/20 border-2 border-accent text-accent"
                    : "bg-[var(--bg-input)] border border-[var(--border-default)] text-[var(--text-muted)]",
                ].join(" ")}
                aria-hidden="true"
              >
                {isDone ? (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={[
                  "text-xs font-medium transition-colors duration-300",
                  isActive ? "text-accent" : isDone ? "text-[var(--text-secondary)]" : "text-[var(--text-muted)]",
                ].join(" ")}
              >
                {label}
              </span>
            </div>
            {/* Connector */}
            {i < steps.length - 1 && (
              <div
                className={[
                  "w-8 h-px transition-colors duration-500",
                  isDone ? "bg-accent/50" : "bg-[var(--border-default)]",
                ].join(" ")}
                aria-hidden="true"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Trust footer ─────────────────────────────────────────────────────────────

function TrustFooter() {
  return (
    <div className="flex items-center justify-center gap-2 mt-6 pb-8">
      <ShieldCheck size={13} className="text-emerald-400 flex-shrink-0" aria-hidden="true" />
      <p className="text-[var(--text-muted)] text-xs text-center">
        256-bit encrypted · SOC 2 compliant · Trusted by 50,000+ students
      </p>
    </div>
  );
}

// ─── SignupPage ───────────────────────────────────────────────────────────────

/**
 * SignupPage — Role-based signup orchestrator.
 *
 * State machine:
 *  selectedRole = null           → show role selector only (step 0)
 *  selectedRole = "student"      → show role selector + StudentSignupForm (step 1)
 *  selectedRole = "alumni"       → show role selector + AlumniSignupForm  (step 1)
 *
 * Calling onBack inside either form resets selectedRole to null.
 */
export default function SignupPage() {
  const [selectedRole, setSelectedRole] = useState(null);
  const formRef = useRef(null);

  // Smooth-scroll to form when role is selected on mobile
  useEffect(() => {
    if (selectedRole && formRef.current) {
      const timer = setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [selectedRole]);

  const handleRoleSelect = (role) => {
    // Allows toggling: clicking the already-selected card deselects
    setSelectedRole((prev) => (prev === role ? null : role));
  };

  const handleBack = () => setSelectedRole(null);

  const step = selectedRole ? 1 : 0;

  return (
    <>
      {/* Page shell */}
      <div className="min-h-screen bg-[var(--bg-primary)] font-sans antialiased relative transition-colors duration-300">
        <AmbientBackground />

        {/* Theme Toggle (floating) */}
        <div className="fixed top-5 right-5 z-50" style={{ animation: "fadeUp 0.5s 0.6s ease both" }}>
          <ThemeToggle />
        </div>

        {/* Scrollable content column */}
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-start px-4 sm:px-6 pt-10 sm:pt-14">
          <div className="w-full max-w-2xl">

            {/* Header */}
            <PageHeader hasRole={!!selectedRole} />

            {/* Progress stepper */}
            <ProgressStepper step={step} />

            {/* ── Step 0 + Step 1: Role selector always visible ──────────── */}
            <RoleSelector
              selectedRole={selectedRole}
              onSelect={handleRoleSelect}
            />

            {/* ── Step 1: Dynamic form ────────────────────────────────────── */}
            {selectedRole && (
              <div
                ref={formRef}
                className="mt-6 scroll-mt-8"
              >
                {selectedRole === "student" ? (
                  <StudentSignupForm
                    key="student"
                    onSubmit={handleStudentSubmit}
                    onBack={handleBack}
                  />
                ) : (
                  <AlumniSignupForm
                    key="alumni"
                    onSubmit={handleAlumniSubmit}
                    onBack={handleBack}
                  />
                )}
              </div>
            )}

            {/* ── No role yet: login redirect ─────────────────────────────── */}
            {!selectedRole && (
              <p
                className="text-center text-[var(--text-muted)] text-xs mt-6 pb-8"
                style={{ animation: "fadeUp 0.5s 0.3s ease both" }}
              >
                Already have an account?{" "}
                <a
                  href="/login"
                  className="text-accent hover:text-accent-hover font-semibold transition-colors duration-150 focus:outline-none focus:underline"
                >
                  Sign in →
                </a>
              </p>
            )}

            {/* Trust footer */}
            <TrustFooter />
          </div>
        </div>
      </div>
    </>
  );
}