import { Sidebar } from "@shared/components/navigation/Sidebar";
import { Topbar } from "@shared/components/navigation/Topbar";

export function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <Topbar />
      <div className="mx-auto flex max-w-7xl gap-4 p-4">
        <Sidebar />
        <main className="w-full rounded-xl bg-white p-4 shadow-sm">{children}</main>
      </div>
    </div>
  );
}
