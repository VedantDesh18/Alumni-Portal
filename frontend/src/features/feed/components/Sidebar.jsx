import { useState } from "react";
import {
  Rss,
  Network,
  GraduationCap,
  CalendarDays,
  MessageSquare,
  Bell,
  User,
  ChevronRight,
  Flame,
  Menu,
  X,
  Settings,
  LogOut,
} from "lucide-react";

const NAV_ITEMS = [
  { icon: Rss, label: "Feed", id: "feed" },
  { icon: Network, label: "Network", id: "network" },
  { icon: GraduationCap, label: "Mentorship", id: "mentorship" },
  { icon: CalendarDays, label: "Events", id: "events" },
  { icon: MessageSquare, label: "Messages", id: "messages", badge: 3 },
  { icon: Bell, label: "Notifications", id: "notifications", badge: 7 },
  { icon: User, label: "Profile", id: "profile" },
];

export default function Sidebar({ activeNav, setActiveNav }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    setActiveNav(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile hamburger */}
      <button
        aria-label="Open menu"
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-xl bg-surface border border-default backdrop-blur-xl text-primary shadow-lg hover:border-accent/30 transition-all"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Backdrop overlay on mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-primary/80 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen z-40 w-64 flex flex-col
          bg-surface backdrop-blur-2xl border-r border-default
          transition-transform duration-300 ease-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          shadow-card`}
      >
        {/* Ambient top glow */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

        {/* Logo */}
        <div className="px-5 py-6 border-b border-default">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center shadow-lg shadow-accent/30 flex-shrink-0">
              <Flame size={17} className="text-on-accent" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-playfair text-[17px] font-bold text-primary tracking-tight leading-none">
                Alma<span className="text-accent">Connect</span>
              </h1>
              <p className="text-[9px] text-muted mt-0.5 tracking-widest uppercase font-medium">
                Alumni Network
              </p>
            </div>
          </div>
        </div>

        {/* Network stats pill */}
        <div className="mx-4 mt-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-accent/5 border border-accent/15">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <p className="text-[10px] text-accent/80 font-medium">
              <span className="text-accent font-bold">4,281</span> alumni online
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto scrollbar-none">
          <p className="text-[9px] text-label font-semibold uppercase tracking-widest px-4 pb-2 pt-1">
            Main
          </p>
          {NAV_ITEMS.map(({ icon: Icon, label, id, badge }) => {
            const isActive = activeNav === id;
            return (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative
                  ${
                    isActive
                      ? "bg-accent/10 text-accent border border-accent/20 shadow-sm shadow-accent/10"
                      : "text-secondary hover:text-primary hover:bg-input border border-transparent"
                  }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-accent rounded-full" />
                )}
                <Icon
                  size={17}
                  className={`flex-shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                    isActive ? "text-accent" : ""
                  }`}
                />
                <span className="flex-1 text-left text-[13px]">{label}</span>
                {badge && (
                  <span className="text-[10px] font-bold bg-accent text-on-accent rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 leading-none">
                    {badge}
                  </span>
                )}
                {isActive && !badge && (
                  <ChevronRight size={13} className="text-accent/50" />
                )}
              </button>
            );
          })}

          <div className="pt-3">
            <p className="text-[9px] text-label font-semibold uppercase tracking-widest px-4 pb-2">
              Account
            </p>
            <button
              onClick={() => handleNav("settings")}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] text-muted hover:text-primary hover:bg-input border border-transparent transition-all group"
            >
              <Settings size={17} className="group-hover:rotate-45 transition-transform duration-300" />
              Settings
            </button>
          </div>
        </nav>

        {/* User profile footer */}
        <div className="p-4 border-t border-default">
          <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-input transition-colors cursor-pointer group">
            <div className="relative flex-shrink-0">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=aditya2025"
                alt="Aditya Sharma"
                className="w-9 h-9 rounded-full border-2 border-accent/30 bg-surface-solid object-cover"
              />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-primary truncate">Aditya Sharma</p>
              <p className="text-[10px] text-muted truncate">SDE @ Google · '22</p>
            </div>
            <LogOut
              size={14}
              className="text-muted group-hover:text-primary transition-colors flex-shrink-0"
            />
          </div>
        </div>
      </aside>
    </>
  );
}