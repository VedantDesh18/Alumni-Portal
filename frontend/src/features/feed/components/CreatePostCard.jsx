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
    <div className="bg-surface backdrop-blur-xl border border-default rounded-2xl p-5
      shadow-card hover:border-hover transition-all duration-300">

      <div className="flex items-start gap-3.5">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=aditya2025"
            alt="You"
            className="w-10 h-10 rounded-full border-2 border-accent/30 bg-surface-solid object-cover"
          />
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-primary" />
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
              className="w-full bg-input border border-default rounded-xl px-4 py-3
                text-sm text-primary placeholder-muted focus:outline-none
                focus:border-accent/30 focus:ring-1 focus:ring-accent/10
                resize-none transition-all leading-relaxed"
            />
          ) : (
            <button
              onClick={() => setFocused(true)}
              className="w-full text-left bg-input hover:bg-input-hover
                border border-default hover:border-hover rounded-xl px-4 py-3
                text-sm text-muted hover:text-primary transition-all duration-200"
            >
              Share an achievement, opportunity, or thought...
            </button>
          )}
        </div>
      </div>

      {/* Divider + actions */}
      <div className="flex items-center gap-1 mt-4 pt-4 border-t border-default flex-wrap">
        {POST_ACTIONS.map(({ icon: Icon, label, color }) => (
          <button
            key={label}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-secondary hover:text-primary text-xs font-medium transition-all duration-150 ${color}`}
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
                ? "bg-accent text-on-accent hover:bg-accent-hover shadow-md shadow-accent/20"
                : "bg-accent/20 text-accent/40 cursor-not-allowed"
            }`}
        >
          <Send size={13} />
          Post
        </button>
      </div>
    </div>
  );
}