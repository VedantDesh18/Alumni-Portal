// src/shared/components/ThemeToggle.jsx
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@context/ThemeContext";

/**
 * ThemeToggle — Premium animated toggle switch for light/dark mode.
 *
 * Features:
 *  • Pill-shaped track (48×26px) with a sliding knob (20×20px)
 *  • Sun/Moon icons from lucide-react
 *  • 300ms spring-like CSS transition
 *  • Accessible: role="switch", aria-checked, keyboard Enter/Space
 *  • Amber glow in dark mode, warm surface in light mode
 */
export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleTheme();
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      onKeyDown={handleKeyDown}
      className={`
        relative inline-flex items-center
        w-[52px] h-[28px] rounded-full
        transition-all duration-300 ease-in-out
        focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:ring-offset-2
        ${isDark
          ? "bg-slate-800 border border-white/10 shadow-inner shadow-black/30 focus-visible:ring-offset-slate-900"
          : "bg-amber-50 border border-amber-200/60 shadow-sm focus-visible:ring-offset-white"
        }
        ${className}
      `}
    >
      {/* Track icons — Sun on left, Moon on right */}
      <span className="absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none">
        <Sun
          size={12}
          className={`transition-opacity duration-300 ${
            isDark ? "opacity-30 text-slate-500" : "opacity-70 text-amber-500"
          }`}
          aria-hidden="true"
        />
        <Moon
          size={12}
          className={`transition-opacity duration-300 ${
            isDark ? "opacity-70 text-amber-400" : "opacity-30 text-slate-400"
          }`}
          aria-hidden="true"
        />
      </span>

      {/* Sliding knob */}
      <span
        className={`
          absolute top-[3px]
          w-[22px] h-[22px] rounded-full
          flex items-center justify-center
          transition-all duration-300 ease-[cubic-bezier(0.68,-0.30,0.27,1.30)]
          ${isDark
            ? "translate-x-[26px] bg-gradient-to-br from-amber-400 to-orange-400 shadow-lg shadow-amber-500/40"
            : "translate-x-[3px] bg-white shadow-md shadow-amber-200/40"
          }
        `}
        aria-hidden="true"
      >
        {isDark ? (
          <Moon size={11} className="text-slate-900" strokeWidth={2.5} />
        ) : (
          <Sun size={11} className="text-amber-500" strokeWidth={2.5} />
        )}
      </span>
    </button>
  );
}
