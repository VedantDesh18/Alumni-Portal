import EventCard from "./EventCard";
import SuggestedMentorCard from "./SuggestedMentorCard";

export default function RightActivityPanel() {
  return (
    <aside className="hidden xl:flex flex-col gap-4 w-[280px] flex-shrink-0">
      <EventCard />
      <SuggestedMentorCard />

      {/* Footer links */}
      <div className="px-1 pb-4">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {["About", "Help", "Privacy", "Terms", "Cookies"].map((link) => (
            <button
              key={link}
              className="text-[10px] text-slate-700 hover:text-slate-500 transition-colors"
            >
              {link}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-slate-800 mt-2">
          © 2025 AlmaConnect Inc.
        </p>
      </div>
    </aside>
  );
}