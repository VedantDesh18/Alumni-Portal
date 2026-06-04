import { Sidebar } from "@shared/components/navigation/Sidebar";
import { Topbar } from "@shared/components/navigation/Topbar";

export function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-primary font-sans text-primary transition-colors duration-300">
      <Topbar />
      <div className="mx-auto flex max-w-7xl gap-4 p-4">
        <Sidebar />
        <main className="w-full rounded-xl bg-surface border border-default shadow-card p-4 backdrop-blur-md">
          {children}
        </main>
      </div>
    </div>
  );
}
