import { useState } from "react";
import { ImageIcon, Link2, CalendarDays, SmilePlus, Send } from "lucide-react";

const POST_ACTIONS = [
  { icon: ImageIcon, label: "Photo", color: "hover:text-sky-400 hover:bg-sky-400/5" },
  { icon: Link2, label: "Article", color: "hover:text-emerald-400 hover:bg-emerald-400/5" },
  { icon: CalendarDays, label: "Event", color: "hover:text-purple-400 hover:bg-purple-400/5" },
  { icon: SmilePlus, label: "Celebrate", color: "hover:text-amber-400 hover:bg-amber-400/5" },
];

export default function CreatePostCard() {
  const [text, setText] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <div className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5
      shadow-xl shadow-black/20 hover:border-white/[0.12] transition-all duration-300">

      <div className="flex items-start gap-3.5">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=aditya2025"
            alt="You"
            className="w-10 h-10 rounded-full border-2 border-amber-400/30 bg-slate-800 object-cover"
          />
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-950" />
        </div>

        {/* Input area */}
        <div className="flex-1">
          {focused ? (
            <textarea
              autoFocus
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onBlur={() => !text && setFocused(false)}
              placeholder="Share an achievement, opportunity, or thought with your alumni network..."
              className="w-full bg-white/[0.05] border border-white/[0.12] rounded-xl px-4 py-3
                text-sm text-slate-200 placeholder-slate-600 focus:outline-none
                focus:border-amber-400/30 focus:ring-1 focus:ring-amber-400/10
                resize-none transition-all leading-relaxed"
            />
          ) : (
            <button
              onClick={() => setFocused(true)}
              className="w-full text-left bg-white/[0.04] hover:bg-white/[0.07]
                border border-white/[0.08] hover:border-white/[0.18] rounded-xl px-4 py-3
                text-sm text-slate-600 hover:text-slate-500 transition-all duration-200"
            >
              Share an achievement, opportunity, or thought...
            </button>
          )}
        </div>
      </div>

      {/* Divider + actions */}
      <div className="flex items-center gap-1 mt-4 pt-4 border-t border-white/[0.06] flex-wrap">
        {POST_ACTIONS.map(({ icon: Icon, label, color }) => (
          <button
            key={label}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-slate-500 text-xs font-medium transition-all duration-150 ${color}`}
          >
            <Icon size={14} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}

        {/* Post button */}
        <button
          disabled={!text.trim()}
          className={`ml-auto flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200
            ${
              text.trim()
                ? "bg-amber-400 text-slate-900 hover:bg-amber-300 shadow-md shadow-amber-400/20"
                : "bg-amber-400/20 text-amber-400/40 cursor-not-allowed"
            }`}
        >
          <Send size={13} />
          Post
        </button>
      </div>
    </div>
  );
}