import { Sparkles, Star, ExternalLink } from "lucide-react";

const MENTORS = [
  {
    id: 1,
    name: "Priya Patel",
    role: "Senior PM",
    company: "Microsoft",
    batch: "B.Tech '18",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priyap2025",
    skills: ["Product", "Strategy"],
    rating: 4.9,
    sessions: 38,
    available: true,
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "ML Engineer",
    company: "OpenAI",
    batch: "M.Tech '20",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rahulv2025",
    skills: ["AI/ML", "Python"],
    rating: 5.0,
    sessions: 52,
    available: true,
  },
  {
    id: 3,
    name: "Sneha Gupta",
    role: "Founding Engineer",
    company: "YC W25 Startup",
    batch: "B.Tech '19",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=snehag2025",
    skills: ["Startup", "Full-Stack"],
    rating: 4.8,
    sessions: 21,
    available: false,
  },
];

export default function SuggestedMentorCard() {
  return (
    <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5
      shadow-xl shadow-black/20">

      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
          <Sparkles size={13} className="text-amber-400" />
        </div>
        <h3 className="text-sm font-semibold text-slate-200">Suggested Mentors</h3>
      </div>

      <div className="space-y-4">
        {MENTORS.map((mentor) => (
          <div key={mentor.id} className="group">
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <img
                  src={mentor.avatar}
                  alt={mentor.name}
                  className="w-10 h-10 rounded-full border-2 border-white/10 bg-slate-800 object-cover"
                />
                <div
                  className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-slate-950
                    ${mentor.available ? "bg-emerald-400" : "bg-slate-600"}`}
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-semibold text-slate-200 truncate group-hover:text-amber-400 transition-colors">
                    {mentor.name}
                  </p>
                  <button className="text-slate-700 hover:text-slate-400 transition-colors ml-1 flex-shrink-0">
                    <ExternalLink size={11} />
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 truncate">
                  {mentor.role} · {mentor.company}
                </p>

                {/* Rating + sessions */}
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-0.5">
                    <Star size={9} className="text-amber-400 fill-amber-400" />
                    <span className="text-[10px] text-amber-400/80 font-medium">{mentor.rating}</span>
                  </div>
                  <span className="text-slate-800 text-[10px]">·</span>
                  <span className="text-[10px] text-slate-600">{mentor.sessions} sessions</span>
                  <span className="text-slate-800 text-[10px]">·</span>
                  <span className={`text-[10px] font-medium ${mentor.available ? "text-emerald-400" : "text-slate-600"}`}>
                    {mentor.available ? "Available" : "Busy"}
                  </span>
                </div>

                {/* Skills */}
                <div className="flex items-center gap-1.5 mt-2">
                  {mentor.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05]
                        border border-white/[0.1] text-slate-500"
                    >
                      {skill}
                    </span>
                  ))}
                  <button
                    disabled={!mentor.available}
                    className={`ml-auto text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all flex-shrink-0
                      ${
                        mentor.available
                          ? "border-amber-400/30 text-amber-400 hover:bg-amber-400/10 hover:border-amber-400/50"
                          : "border-white/10 text-slate-600 cursor-not-allowed"
                      }`}
                  >
                    Connect
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 pt-4 border-t border-white/[0.06] text-xs text-amber-400/60 hover:text-amber-400 transition-colors text-center">
        Browse all mentors →
      </button>
    </div>
  );
}