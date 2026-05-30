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
    <aside className="hidden w-60 rounded-xl bg-white p-3 shadow-sm lg:block">
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm ${
                isActive ? "bg-brand-100 text-brand-700" : "text-slate-600 hover:bg-slate-100"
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
