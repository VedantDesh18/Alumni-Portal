import { useState } from "react";
import { Search, Bell, MessageSquare, ChevronDown, Sparkles, X } from "lucide-react";
import ThemeToggle from "@shared/components/ThemeToggle";

export default function TopNavbar() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 px-5 py-3
      bg-surface backdrop-blur-2xl border-b border-default shadow-card transition-colors duration-300">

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
              searchFocused ? "text-accent" : "text-muted"
            }`}
          />
          <input
            type="text"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search alumni, posts, companies..."
            className={`w-full bg-input border rounded-xl py-2.5 pl-9 pr-9 text-sm text-primary
              placeholder-muted focus:outline-none transition-all duration-200
              ${
                searchFocused
                  ? "border-accent/30 bg-input-focus ring-1 ring-accent/10"
                  : "border-default hover:border-hover"
              }`}
          />
          {searchVal && (
            <button
              onClick={() => setSearchVal("")}
              className="absolute right-3 text-secondary hover:text-primary transition-colors"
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
          bg-gradient-to-r from-accent/10 to-accent-hover/10 border border-accent/20
          text-accent text-xs font-medium hover:border-accent/40 transition-all mr-1">
          <Sparkles size={13} />
          AI Match
        </button>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl text-secondary hover:text-primary hover:bg-input-hover transition-all">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full shadow-sm shadow-accent/50" />
        </button>

        {/* Messages */}
        <button className="relative p-2.5 rounded-xl text-secondary hover:text-primary hover:bg-input-hover transition-all">
          <MessageSquare size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-400 rounded-full shadow-sm shadow-emerald-400/50" />
        </button>

        {/* Theme Toggle */}
        <div className="mr-1 sm:mr-2 flex items-center">
          <ThemeToggle />
        </div>

        {/* Divider */}
        <div className="w-px h-5 border-l border-default mx-2" />

        {/* Profile pill */}
        <button className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl
          hover:bg-input-hover border border-transparent hover:border-default transition-all group">
          <div className="relative">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=aditya2025"
              alt="Aditya Sharma"
              className="w-8 h-8 rounded-full border-2 border-accent/30 bg-surface-solid object-cover"
            />
            <div className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-400 rounded-full border-2 border-primary" />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-[12px] font-semibold text-primary leading-tight">Aditya</p>
            <p className="text-[10px] text-muted leading-tight">B.Tech '22</p>
          </div>
          <ChevronDown
            size={13}
            className="text-muted group-hover:text-primary hidden sm:block transition-transform group-hover:rotate-180 duration-200"
          />
        </button>
      </div>
    </header>
  );
}