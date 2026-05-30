import { useState } from "react";
import { Search, Bell, MessageSquare, ChevronDown, Sparkles, X } from "lucide-react";

export default function TopNavbar() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 px-5 py-3
      bg-slate-950/75 backdrop-blur-2xl border-b border-white/[0.06] shadow-md shadow-black/20">

      {/* Left spacer for mobile hamburger */}
      <div className="w-8 lg:hidden flex-shrink-0" />

      {/* Search bar */}
      <div className="flex-1 max-w-lg">
        <div
          className={`relative flex items-center transition-all duration-300 ${
            searchFocused ? "scale-[1.01]" : ""
          }`}
        >
          <Search
            size={15}
            className={`absolute left-3.5 transition-colors duration-200 ${
              searchFocused ? "text-amber-400" : "text-slate-600"
            }`}
          />
          <input
            type="text"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search alumni, posts, companies..."
            className={`w-full bg-white/[0.05] border rounded-xl py-2.5 pl-9 pr-9 text-sm text-slate-300
              placeholder-slate-600 focus:outline-none transition-all duration-200
              ${
                searchFocused
                  ? "border-amber-400/30 bg-white/[0.07] ring-1 ring-amber-400/10"
                  : "border-white/[0.08] hover:border-white/[0.14]"
              }`}
          />
          {searchVal && (
            <button
              onClick={() => setSearchVal("")}
              className="absolute right-3 text-slate-500 hover:text-slate-300 transition-colors"
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1 ml-auto">
        {/* AI Assist pill – premium feature indicator */}
        <button className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl
          bg-gradient-to-r from-amber-400/10 to-orange-400/10 border border-amber-400/20
          text-amber-400 text-xs font-medium hover:border-amber-400/40 transition-all mr-1">
          <Sparkles size={13} />
          AI Match
        </button>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.07] transition-all">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-amber-400 rounded-full shadow-sm shadow-amber-400/50" />
        </button>

        {/* Messages */}
        <button className="relative p-2.5 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.07] transition-all">
          <MessageSquare size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-400 rounded-full shadow-sm shadow-emerald-400/50" />
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-2" />

        {/* Profile pill */}
        <button className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl
          hover:bg-white/[0.07] border border-transparent hover:border-white/[0.1] transition-all group">
          <div className="relative">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=aditya2025"
              alt="Aditya Sharma"
              className="w-8 h-8 rounded-full border-2 border-amber-400/30 bg-slate-800 object-cover"
            />
            <div className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-400 rounded-full border-2 border-slate-950" />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-[12px] font-semibold text-slate-200 leading-tight">Aditya</p>
            <p className="text-[10px] text-slate-500 leading-tight">B.Tech '22</p>
          </div>
          <ChevronDown
            size={13}
            className="text-slate-600 group-hover:text-slate-400 hidden sm:block transition-transform group-hover:rotate-180 duration-200"
          />
        </button>
      </div>
    </header>
  );
}