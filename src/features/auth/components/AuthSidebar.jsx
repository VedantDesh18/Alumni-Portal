// src/features/auth/components/AuthSidebar.jsx
import { GraduationCap, Users, TrendingUp, Star, ShieldCheck } from "lucide-react";

// ─── Static data — lives here so LoginPage stays clean ───────────────────────

const STATS = [
  {
    icon: Users,
    label: "12k+ Active Mentors",
    color: "text-amber-400",
    bg: "bg-amber-400/10 border-amber-400/20",
  },
  {
    icon: TrendingUp,
    label: "85% Placement Rate",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10 border-emerald-400/20",
  },
  {
    icon: Star,
    label: "4.9 / 5 Rating",
    color: "text-sky-400",
    bg: "bg-sky-400/10 border-sky-400/20",
  },
];

const TESTIMONIAL = {
  quote:
    "AlmaConnect changed my career trajectory completely. My mentor's referral landed me at Google.",
  name: "Arjun Mehta",
  role: "SDE-2 @ Google · NIT Trichy",
  initials: "AM",
  avatarGradient: "from-sky-400 to-blue-600",
};

// ─── Sub-components (private to this file) ───────────────────────────────────

function Logo() {
  return (
    <div
      className="relative z-10 flex items-center gap-3"
      style={{ animation: "fadeUp 0.5s ease both" }}
    >
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-xl shadow-amber-500/30">
        <GraduationCap size={18} className="text-white" aria-hidden="true" />
      </div>
      <span className="font-serif text-xl font-bold text-white tracking-tight">
        Alma<span className="text-amber-400">Connect</span>
      </span>
    </div>
  );
}

function StatChip({ icon: Icon, label, color, bg }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold ${color} ${bg}`}
    >
      <Icon size={13} aria-hidden="true" />
      {label}
    </div>
  );
}

function TestimonialCard({ quote, name, role, initials, avatarGradient }) {
  return (
    <div className="relative rounded-2xl bg-slate-900/50 backdrop-blur-md border border-white/8 p-5 shadow-2xl max-w-sm">
      {/* Decorative quote mark */}
      <div className="absolute -top-3 -left-1 text-slate-700" aria-hidden="true">
        <svg width="28" height="22" viewBox="0 0 28 22" fill="currentColor">
          <path d="M0 22V13.364C0 9.773 1.068 6.81 3.205 4.477 5.341 2.144 8.295.682 12.068 0l1.023 2.045C10.682 2.727 8.795 3.818 7.659 5.364 6.523 6.864 5.955 8.59 5.955 10.545H11V22H0zm17 0V13.364c0-3.59 1.068-6.554 3.205-8.887C22.341 2.144 25.295.682 29.068 0L30.09 2.045c-2.409.682-4.295 1.773-5.432 3.319C23.523 6.864 22.955 8.59 22.955 10.545H28V22H17z" />
        </svg>
      </div>

      <p className="text-slate-300 text-sm leading-relaxed mb-4 pl-2">
        {quote}
      </p>

      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-full bg-gradient-to-br ${avatarGradient} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
          aria-hidden="true"
        >
          {initials}
        </div>

        {/* Author info */}
        <div>
          <p className="text-white text-sm font-semibold leading-none mb-0.5">{name}</p>
          <p className="text-slate-500 text-xs">{role}</p>
        </div>

        {/* Stars */}
        <div className="ml-auto flex gap-0.5" aria-label="5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={11} className="fill-amber-400 text-amber-400" aria-hidden="true" />
          ))}
        </div>
      </div>
    </div>
  );
}

function TrustBadge() {
  return (
    <div className="relative z-10 flex items-center gap-2.5">
      <ShieldCheck size={15} className="text-emerald-400 flex-shrink-0" aria-hidden="true" />
      <p className="text-slate-500 text-xs">
        256-bit encrypted · SOC 2 compliant · Trusted by 50,000+ students
      </p>
    </div>
  );
}

// ─── Ambient background (blobs + textures) ───────────────────────────────────

function AmbientBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Colour blobs */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[130px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-600/7 rounded-full blur-[110px]" />
      <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-indigo-600/6 rounded-full blur-[100px]" />

      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Diagonal line texture */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.15) 0.5px, transparent 0.5px)",
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}

// ─── AuthSidebar ─────────────────────────────────────────────────────────────

/**
 * AuthSidebar — Premium editorial left panel.
 *
 * Self-contained; no props required.
 * Only rendered on lg+ screens (hidden on mobile via AuthLayout).
 */
export default function AuthSidebar() {
  return (
    <>
      <AmbientBackground />

      {/* Logo — top */}
      <Logo />

      {/* Hero copy — centre */}
      <div className="relative z-10 space-y-8 max-w-lg">
        {/* Eyebrow badge */}
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold tracking-widest uppercase"
          style={{ animation: "fadeUp 0.55s 0.1s ease both" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />
          Welcome back
        </div>

        {/* Headline */}
        <div style={{ animation: "fadeUp 0.6s 0.2s ease both" }}>
          <h1 className="font-serif text-4xl xl:text-5xl font-bold text-white leading-[1.08] tracking-tight">
            Your mentor is{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
              waiting
            </span>{" "}
            for you.
          </h1>
        </div>

        {/* Subtext */}
        <p
          className="text-slate-400 text-lg leading-relaxed font-light max-w-sm"
          style={{ animation: "fadeUp 0.6s 0.3s ease both" }}
        >
          Pick up right where you left off. Sessions, referrals, and career
          milestones — all in one place.
        </p>

        {/* Stat chips */}
        <div
          className="flex flex-wrap gap-2.5"
          style={{ animation: "fadeUp 0.6s 0.4s ease both" }}
        >
          {STATS.map((stat) => (
            <StatChip key={stat.label} {...stat} />
          ))}
        </div>

        {/* Testimonial */}
        <div style={{ animation: "fadeUp 0.65s 0.5s ease both" }}>
          <TestimonialCard {...TESTIMONIAL} />
        </div>
      </div>

      {/* Trust badge — bottom */}
      <div style={{ animation: "fadeUp 0.65s 0.6s ease both" }}>
        <TrustBadge />
      </div>
    </>
  );
}