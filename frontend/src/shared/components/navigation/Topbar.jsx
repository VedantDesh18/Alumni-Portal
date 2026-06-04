import ThemeToggle from "@shared/components/ThemeToggle";

export function Topbar() {
  return (
    <header className="border-b border-default bg-surface/80 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <p className="text-sm font-semibold text-primary">
          AI Powered Alumni Mentorship Portal
        </p>
        <div className="flex items-center gap-4">
          <p className="text-xs text-muted">Role-aware dashboard</p>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
