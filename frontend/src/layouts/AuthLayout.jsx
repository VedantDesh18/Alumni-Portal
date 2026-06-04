import ThemeToggle from "@shared/components/ThemeToggle";

export function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)] p-4 transition-colors duration-300 relative">
      {/* Theme Toggle */}
      <div className="fixed top-5 right-5 z-50">
        <ThemeToggle />
      </div>

      <div
        className="w-full max-w-md rounded-xl bg-[var(--bg-surface)] border border-[var(--border-default)] p-6"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        {children}
      </div>
    </div>
  );
}
