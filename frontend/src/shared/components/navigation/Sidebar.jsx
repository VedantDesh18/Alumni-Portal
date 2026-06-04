import { NavLink } from "react-router-dom";

const links = [
  { label: "Dashboard", to: "/student/dashboard" },
  { label: "Mentorship", to: "/student/mentorship" },
  { label: "Jobs", to: "/student/jobs" },
  { label: "Events", to: "/student/events" },
  { label: "Profile", to: "/profile" },
];

export function Sidebar() {
  return (
    <aside className="hidden w-60 rounded-xl bg-surface border border-default p-3 shadow-card lg:block transition-colors duration-300 backdrop-blur-md">
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? "bg-amber-400/10 text-amber-500"
                  : "text-secondary hover:bg-input hover:text-primary"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
