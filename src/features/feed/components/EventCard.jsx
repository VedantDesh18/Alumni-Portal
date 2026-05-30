import { CalendarDays, MapPin, Users, ArrowRight } from "lucide-react";

const EVENTS = [
  {
    id: 1,
    title: "Annual Alumni Summit 2025",
    date: "Mar 15",
    day: "Sat",
    location: "IIT Delhi Campus",
    attendees: 342,
    type: "In-Person",
    typeStyle: "bg-amber-400/10 text-amber-400 border-amber-400/20",
    emoji: "🎓",
    gradient: "from-amber-500/15 to-orange-500/5",
    border: "hover:border-amber-400/25",
  },
  {
    id: 2,
    title: "Tech Industry AMA Session",
    date: "Mar 22",
    day: "Sat",
    location: "Virtual · Zoom",
    attendees: 89,
    type: "Online",
    typeStyle: "bg-sky-400/10 text-sky-400 border-sky-400/20",
    emoji: "💻",
    gradient: "from-sky-500/15 to-blue-500/5",
    border: "hover:border-sky-400/25",
  },
  {
    id: 3,
    title: "Startup Networking Night",
    date: "Apr 5",
    day: "Sat",
    location: "Bangalore Hub",
    attendees: 167,
    type: "In-Person",
    typeStyle: "bg-purple-400/10 text-purple-400 border-purple-400/20",
    emoji: "🚀",
    gradient: "from-purple-500/15 to-pink-500/5",
    border: "hover:border-purple-400/25",
  },
];

export default function EventCard() {
  return (
    <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5
      shadow-xl shadow-black/20">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
            <CalendarDays size={13} className="text-amber-400" />
          </div>
          <h3 className="text-sm font-semibold text-slate-200">Upcoming Events</h3>
        </div>
        <button className="text-[10px] text-slate-600 hover:text-amber-400 transition-colors flex items-center gap-1">
          View all <ArrowRight size={10} />
        </button>
      </div>

      {/* Events */}
      <div className="space-y-3">
        {EVENTS.map((event) => (
          <div
            key={event.id}
            className={`p-3 rounded-xl bg-gradient-to-br ${event.gradient}
              border border-white/[0.06] ${event.border} cursor-pointer transition-all duration-200
              hover:shadow-md hover:shadow-black/20 group`}
          >
            <div className="flex items-start gap-3">
              {/* Date block */}
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/[0.07] border border-white/[0.1]
                flex flex-col items-center justify-center">
                <span className="text-[9px] text-slate-500 uppercase font-semibold leading-none">
                  {event.day}
                </span>
                <span className="text-sm font-bold text-slate-200 leading-tight">
                  {event.date.split(" ")[1]}
                </span>
                <span className="text-[8px] text-slate-600 leading-none">
                  {event.date.split(" ")[0]}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-slate-200 leading-snug
                  group-hover:text-white transition-colors truncate">
                  {event.emoji} {event.title}
                </p>

                <div className="flex items-center gap-1 mt-1.5">
                  <MapPin size={9} className="text-slate-600 flex-shrink-0" />
                  <span className="text-[10px] text-slate-600 truncate">{event.location}</span>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1">
                    <Users size={9} className="text-slate-600" />
                    <span className="text-[10px] text-slate-600">
                      {event.attendees} going
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full border ${event.typeStyle}`}
                    >
                      {event.type}
                    </span>
                    <button className="text-[10px] text-amber-400 font-semibold hover:underline transition-all">
                      RSVP
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}