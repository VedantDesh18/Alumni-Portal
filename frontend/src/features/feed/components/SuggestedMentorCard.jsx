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
    <div className="bg-surface backdrop-blur-xl border border-default rounded-2xl p-5
      shadow-card transition-colors duration-300">

      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
          <Sparkles size={13} className="text-accent" />
        </div>
        <h3 className="text-sm font-semibold text-primary">Suggested Mentors</h3>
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
                  className="w-10 h-10 rounded-full border-2 border-default bg-surface-solid object-cover"
                />
                <div
                  className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-surface
                    ${mentor.available ? "bg-emerald-400" : "bg-muted"}`}
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-semibold text-primary truncate group-hover:text-accent transition-colors">
                    {mentor.name}
                  </p>
                  <button className="text-secondary hover:text-primary transition-colors ml-1 flex-shrink-0">
                    <ExternalLink size={11} />
                  </button>
                </div>
                <p className="text-[11px] text-muted truncate">
                  {mentor.role} · {mentor.company}
                </p>

                {/* Rating + sessions */}
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-0.5">
                    <Star size={9} className="text-accent fill-accent" />
                    <span className="text-[10px] text-accent/80 font-medium">{mentor.rating}</span>
                  </div>
                  <span className="text-label text-[10px]">·</span>
                  <span className="text-[10px] text-muted">{mentor.sessions} sessions</span>
                  <span className="text-label text-[10px]">·</span>
                  <span className={`text-[10px] font-medium ${mentor.available ? "text-emerald-400" : "text-muted"}`}>
                    {mentor.available ? "Available" : "Busy"}
                  </span>
                </div>

                {/* Skills */}
                <div className="flex items-center gap-1.5 mt-2">
                  {mentor.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-input
                        border border-default text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                  <button
                    disabled={!mentor.available}
                    className={`ml-auto text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all flex-shrink-0
                      ${
                        mentor.available
                          ? "border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/50"
                          : "border-default text-muted cursor-not-allowed"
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

      <button className="w-full mt-4 pt-4 border-t border-default text-xs text-accent/60 hover:text-accent transition-colors text-center">
        Browse all mentors →
      </button>
    </div>
  );
}