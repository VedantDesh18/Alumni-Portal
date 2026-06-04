// src/features/auth/components/RoleSelector.jsx
import { GraduationCap, Briefcase, Check } from "lucide-react";

// ─── Role definitions ─────────────────────────────────────────────────────────

const ROLES = [
  {
    id: "student",
    icon: GraduationCap,
    title: "Student",
    tagline: "Start your career journey",
    description:
      "Connect with alumni mentors, land internships, and accelerate your path to your dream role.",
    benefits: [
      "Access 12,000+ alumni mentors",
      "Get referrals & job leads",
      "Structured career roadmaps",
      "1-on-1 mentorship sessions",
    ],
    // Inactive palette
    iconColor: "text-accent",
    iconBg: "bg-accent/10 border-accent/20",
    // Active palette
    activeBorder: "border-accent/50",
    activeRing: "ring-accent/20",
    activeBg: "bg-accent/[0.04]",
    activeBadge: "bg-accent/15 border-accent/30 text-accent",
    activeCheck: "bg-accent text-on-accent",
    activeDot: "bg-accent",
  },
  {
    id: "alumni",
    icon: Briefcase,
    title: "Alumni",
    tagline: "Give back & grow your network",
    description:
      "Share your expertise, mentor the next generation, and expand your professional footprint.",
    benefits: [
      "Build a verified mentor profile",
      "Expand your network",
      "Host sessions & workshops",
      "Make a real-world impact",
    ],
    iconColor: "text-sky-400",
    iconBg: "bg-sky-400/10 border-sky-400/20",
    activeBorder: "border-sky-400/50",
    activeRing: "ring-sky-400/20",
    activeBg: "bg-sky-400/[0.04]",
    activeBadge: "bg-sky-400/15 border-sky-400/30 text-sky-400",
    activeCheck: "bg-sky-400 text-slate-950",
    activeDot: "bg-sky-400",
  },
];

// ─── Single role card ─────────────────────────────────────────────────────────

function RoleCard({ role, isSelected, onSelect }) {
  const {
    id, icon: Icon, title, tagline, description, benefits,
    iconColor, iconBg,
    activeBorder, activeRing, activeBg, activeBadge, activeCheck,
  } = role;

  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      aria-pressed={isSelected}
      aria-label={`Select role: ${title}`}
      className={[
        // Base layout
        "relative w-full text-left rounded-2xl border p-5 sm:p-6",
        "transition-all duration-300 outline-none",
        "focus-visible:ring-2 focus-visible:ring-accent/50",
        // Surface states
        isSelected
          ? `${activeBg} ${activeBorder} ring-2 ${activeRing} shadow-xl`
          : "bg-[var(--bg-surface)] border-[var(--border-default)] hover:border-[var(--border-hover)] shadow-lg",
        // Subtle lift on hover
        "hover:-translate-y-0.5 active:translate-y-0",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Selected checkmark badge */}
      {isSelected && (
        <span
          className={`absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center ${activeCheck} shadow-md`}
          aria-hidden="true"
          style={{ animation: "fadeUp 0.2s ease both" }}
        >
          <Check size={13} strokeWidth={2.5} />
        </span>
      )}

      {/* Icon */}
      <div
        className={[
          "w-11 h-11 rounded-xl border flex items-center justify-center mb-4 transition-all duration-300",
          isSelected ? activeBadge : iconBg,
        ].join(" ")}
      >
        <Icon size={20} className={iconColor} aria-hidden="true" />
      </div>

      {/* Title + tagline */}
      <div className="mb-3">
        <h3 className="font-serif text-base font-bold text-[var(--text-primary)] leading-snug">
          {title}
        </h3>
        <p className={`text-xs font-medium mt-0.5 ${iconColor}`}>{tagline}</p>
      </div>

      {/* Description */}
      <p className="text-[var(--text-secondary)] text-xs leading-relaxed mb-4">{description}</p>

      {/* Benefits list */}
      <ul className="space-y-1.5" aria-label={`${title} benefits`}>
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2">
            <span
              className={[
                "w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors duration-300",
                isSelected ? activeCheck : "bg-[var(--bg-input)] text-[var(--text-muted)]",
              ].join(" ")}
              aria-hidden="true"
            >
              <Check size={9} strokeWidth={3} />
            </span>
            <span className="text-[var(--text-secondary)] text-xs leading-relaxed">{benefit}</span>
          </li>
        ))}
      </ul>

      {/* Bottom CTA indicator */}
      <div
        className={[
          "mt-5 pt-4 border-t flex items-center justify-between transition-colors duration-300",
          isSelected ? "border-[var(--border-hover)]" : "border-[var(--border-default)]",
        ].join(" ")}
      >
        <span
          className={[
            "text-xs font-semibold transition-colors duration-300",
            isSelected ? iconColor : "text-[var(--text-muted)]",
          ].join(" ")}
        >
          {isSelected ? "✓ Selected" : `Continue as ${title}`}
        </span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={[
            "transition-all duration-300",
            isSelected ? `${iconColor} translate-x-0.5` : "text-[var(--text-muted)]",
          ].join(" ")}
          aria-hidden="true"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </button>
  );
}

// ─── RoleSelector ─────────────────────────────────────────────────────────────

/**
 * RoleSelector — Displays two premium role cards (Student / Alumni).
 *
 * Props:
 *  selectedRole  {string|null} - Currently active role id or null
 *  onSelect      {function}    - Called with role id when a card is clicked
 */
export default function RoleSelector({ selectedRole, onSelect }) {
  return (
    <div
      className="w-full"
      style={{ animation: "fadeUp 0.5s 0.1s ease both" }}
    >
      {/* Section label */}
      <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-4 text-center">
        I am a…
      </p>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ROLES.map((role) => (
          <RoleCard
            key={role.id}
            role={role}
            isSelected={selectedRole === role.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}