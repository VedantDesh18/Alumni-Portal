import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import CreatePostCard from "../components/CreatePostCard";
import FeedPostCard from "../components/FeedPostCard";
import RightActivityPanel from "../components/RightActivityPanel";

// ─── Dummy Feed Data ────────────────────────────────────────────────────────

const FEED_POSTS = [
  {
    id: 1,
    name: "Arjun Mehta",
    role: "Software Engineer",
    company: "Google",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=arjunm2025",
    time: "2 hours ago",
    verified: true,
    tag: "🏆 Placed",
    tagStyle: "bg-amber-400/10 text-amber-400 border-amber-400/20",
    accentLine:
      "bg-gradient-to-r from-transparent via-amber-400/40 to-transparent",
    content:
      "Thrilled to announce that I've joined Google as a Software Engineer! 🎉\n\nIt's been an incredible journey from BITS Pilani to this moment. Grateful to all the mentors on AlmaConnect who guided me through system design prep and mock interviews. The alumni network here is truly world-class.\n\nIf anyone's preparing for FAANG, feel free to reach out. Happy to pay it forward! 🚀",
    hashtags: ["GoogleLife", "Placement2025", "Grateful", "BITS2024"],
    likes: 247,
    comments: 38,
    shares: 12,
    imageBg:
      "bg-gradient-to-br from-blue-600/25 via-slate-800/30 to-cyan-600/15",
    imageContent: {
      emoji: "🏢",
      title: "Google Mountain View HQ",
      subtitle: "Day 1 as a Googler!",
    },
  },
  {
    id: 2,
    name: "Kavya Reddy",
    role: "Founding Engineer",
    company: "Stealth Startup",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=kavyar2025",
    time: "5 hours ago",
    verified: false,
    tag: "💼 Hiring",
    tagStyle: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
    accentLine:
      "bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent",
    content:
      "We're hiring! 🔥\n\nOur YC W25-backed startup is looking for a passionate Full-Stack Engineer (React + Node.js + PostgreSQL). 6-month internship with strong pre-placement offer. Remote-friendly, competitive stipend, real equity.\n\nBatch 2024 or 2025. CGPA no bar — we care about what you've built, not your grade sheet.\n\nDrop your GitHub / portfolio in the comments or DM me directly. Let's build something impactful! ✨",
    hashtags: ["Hiring", "YCombinator", "Internship2025", "StartupLife"],
    likes: 183,
    comments: 67,
    shares: 44,
    imageBg: null,
    imageContent: null,
  },
  {
    id: 3,
    name: "Dr. Rohan Singhania",
    role: "AI Research Scientist",
    company: "DeepMind",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rohans2025",
    time: "1 day ago",
    verified: true,
    tag: "🎓 Mentoring",
    tagStyle: "bg-purple-400/10 text-purple-400 border-purple-400/20",
    accentLine:
      "bg-gradient-to-r from-transparent via-purple-400/30 to-transparent",
    content:
      "Opening mentorship slots for the next cohort! 📚\n\nI'll be taking on 5 mentees for a 3-month structured mentorship program focused on:\n• Research internship applications (MSRA, DeepMind, Google Brain)\n• ML/AI fundamentals → advanced topics\n• Career transition into research roles\n• Paper reading, writing, and submission\n\nPriority to IIT/NIT/BITS students. Comment 'Interested' below or send me a message here. Let's accelerate your AI journey! 🤖",
    hashtags: ["Mentorship", "AIResearch", "DeepMind", "MachineLearning"],
    likes: 312,
    comments: 94,
    shares: 28,
    imageBg:
      "bg-gradient-to-br from-purple-600/25 via-slate-800/30 to-indigo-600/15",
    imageContent: {
      emoji: "🤖",
      title: "AI Mentorship Cohort 2025",
      subtitle: "5 seats · Applications open",
    },
  },
  {
    id: 4,
    name: "Neha Agarwal",
    role: "Product Manager",
    company: "Razorpay",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=nehaa2025",
    time: "2 days ago",
    verified: false,
    tag: "📢 Event",
    tagStyle: "bg-sky-400/10 text-sky-400 border-sky-400/20",
    accentLine:
      "bg-gradient-to-r from-transparent via-sky-400/30 to-transparent",
    content:
      "Excited to announce the AlmaConnect × Razorpay FinTech Workshop! 💳\n\nI'll be hosting an exclusive session on 'Breaking into Product Management at FinTech Startups'. We'll cover PM interview frameworks, real case studies from Razorpay, and I'll share my personal journey from engineering to PM at a unicorn.\n\nFree for all AlmaConnect members. Saturday, March 22 · 4 PM IST. Link in comments! 🎯",
    hashtags: ["ProductManagement", "FinTech", "Workshop", "AlmaConnect"],
    likes: 156,
    comments: 42,
    shares: 19,
    imageBg: null,
    imageContent: null,
  },
  {
    id: 5,
    name: "Vikram Iyer",
    role: "Senior SDE-II",
    company: "Amazon",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=vikrami2025",
    time: "3 days ago",
    verified: true,
    tag: "🏆 Placed",
    tagStyle: "bg-amber-400/10 text-amber-400 border-amber-400/20",
    accentLine:
      "bg-gradient-to-r from-transparent via-amber-400/30 to-transparent",
    content:
      "Promoted to SDE-II at Amazon! 🎊 One year, two major product launches, and countless learnings later — this feels surreal.\n\nShoutout to my college seniors from this network who reviewed my system design docs and helped me level up faster than I imagined. The alumni ecosystem here is genuinely special.\n\nTo the juniors grinding through placements — the nights spent debugging will absolutely be worth it. Keep going. 💪",
    hashtags: ["Amazon", "CareerGrowth", "SDE2", "Promotion2025"],
    likes: 421,
    comments: 56,
    shares: 8,
    imageBg: null,
    imageContent: null,
  },
];

// ─── Page Component ─────────────────────────────────────────────────────────

export default function FeedPage() {
  const [activeNav, setActiveNav] = useState("feed");

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100">

      {/* ── Ambient background layers ─────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Top subtle gradient wash */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900" />
        {/* Amber glow top-right */}
        <div className="absolute -top-32 right-0 w-[500px] h-[400px] bg-amber-500/[0.04] rounded-full blur-3xl" />
        {/* Blue glow bottom-left */}
        <div className="absolute bottom-0 left-64 w-[400px] h-[400px] bg-blue-500/[0.03] rounded-full blur-3xl" />
        {/* Center subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(0,0,0,0.4)_100%)]" />
        {/* Fine dot grid texture */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* ── Sidebar ───────────────────────────────────────────────── */}
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      {/* ── Main layout (offset by sidebar width) ─────────────────── */}
      <div className="lg:pl-64 min-h-screen relative">

        {/* Sticky top navbar */}
        <TopNavbar />

        {/* ── Content area ────────────────────────────────────────── */}
        <main className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-screen-xl mx-auto flex gap-6 items-start justify-center">

            {/* ── Feed column ───────────────────────────────────── */}
            <div className="flex-1 min-w-0 max-w-2xl space-y-4">

              {/* Welcome banner */}
              <div className="relative overflow-hidden bg-gradient-to-r from-amber-500/[0.08] to-orange-500/[0.04]
                border border-amber-400/[0.18] rounded-2xl p-5 backdrop-blur-xl shadow-xl shadow-black/20">
                {/* Inner glow */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-playfair text-lg font-bold text-white leading-tight">
                      Good morning, Aditya! ☀️
                    </h2>
                    <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                      You have{" "}
                      <span className="text-amber-400 font-semibold">
                        3 new connection requests
                      </span>{" "}
                      and{" "}
                      <span className="text-amber-400 font-semibold">
                        1 mentorship message
                      </span>{" "}
                      waiting.
                    </p>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 flex-shrink-0 ml-4">
                    <button className="px-3 py-2 rounded-xl bg-amber-400 text-slate-900 text-xs font-bold
                      hover:bg-amber-300 transition-colors shadow-md shadow-amber-400/20">
                      View
                    </button>
                  </div>
                </div>

                {/* Stats row */}
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-amber-400/[0.12]">
                  {[
                    { label: "Connections", value: "284" },
                    { label: "Profile views", value: "47 this week" },
                    { label: "Post impressions", value: "1.2k" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="text-xs font-bold text-amber-400">{stat.value}</p>
                      <p className="text-[10px] text-slate-600">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Create post */}
              <CreatePostCard />

              {/* Feed posts */}
              {FEED_POSTS.map((post) => (
                <FeedPostCard key={post.id} post={post} />
              ))}

              {/* End of feed nudge */}
              <div className="text-center py-8">
                <div className="inline-flex items-center gap-2 text-slate-700 text-xs">
                  <div className="w-12 h-px bg-white/[0.08]" />
                  You're all caught up · Check back later
                  <div className="w-12 h-px bg-white/[0.08]" />
                </div>
              </div>
            </div>

            {/* ── Right panel ───────────────────────────────────── */}
            <RightActivityPanel />
          </div>
        </main>
      </div>
    </div>
  );
}