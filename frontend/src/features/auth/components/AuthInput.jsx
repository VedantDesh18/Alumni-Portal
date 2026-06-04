// src/features/auth/components/AuthInput.jsx

/**
 * AuthInput — Reusable controlled input/select for auth forms.
 *
 * Props:
 *  id           {string}    - Input id (also used for <label htmlFor>)
 *  label        {string}    - Field label text (rendered uppercase/small)
 *  type         {string}    - Input type: "text" | "email" | "password" | "url" etc.
 *  as           {string}    - "input" (default) | "select" — switches rendered element
 *  placeholder  {string}    - Placeholder copy (inputs only)
 *  value        {string}    - Controlled value
 *  onChange     {function}  - onChange handler
 *  icon         {Component} - Lucide icon component for left slot
 *  rightSlot    {ReactNode} - Any node rendered in right slot (e.g. eye toggle)
 *  autoComplete {string}    - HTML autocomplete attribute
 *  disabled     {boolean}   - Disables the field
 *  children     {ReactNode} - <option> elements when as="select"
 */

import { ChevronDown } from "lucide-react";

export default function AuthInput({
  id,
  label,
  type = "text",
  as = "input",
  placeholder,
  value,
  onChange,
  icon: Icon,
  rightSlot,
  autoComplete,
  disabled = false,
  children,
}) {
  const isSelect = as === "select";

  // Shared className tokens — themed for both light and dark
  const fieldClass = [
    "w-full rounded-xl border text-sm transition-all duration-200",
    // Background
    "bg-[var(--bg-input)]",
    // Text
    "text-[var(--text-primary)] placeholder-[var(--text-muted)]",
    // Border
    "border-[var(--border-default)]",
    // Padding
    Icon ? "pl-10" : "pl-4",
    isSelect ? "pr-10" : rightSlot ? "pr-12" : "pr-4",
    "py-3",
    // Hover
    "hover:border-[var(--border-hover)] hover:bg-[var(--bg-input-hover)]",
    // Focus
    "focus:outline-none focus:border-accent/50 focus:bg-[var(--bg-input-focus)]",
    "focus:ring-2 focus:ring-accent/10",
    // Select specific
    isSelect ? "appearance-none cursor-pointer" : "",
    // Disabled
    disabled ? "opacity-50 cursor-not-allowed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-1.5">
      {/* Label */}
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-[var(--text-label)] uppercase tracking-wider select-none"
      >
        {label}
      </label>

      {/* Field wrapper */}
      <div className="relative group">
        {/* Left icon */}
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)] group-focus-within:text-accent transition-colors duration-200 z-10">
            <Icon size={16} aria-hidden="true" />
          </div>
        )}

        {/* ── Select ─────────────────────────────────────────────────────── */}
        {isSelect ? (
          <>
            <select
              id={id}
              value={value}
              onChange={onChange}
              disabled={disabled}
              className={fieldClass}
              style={{ colorScheme: "dark" }}
            >
              {children}
            </select>
            {/* Custom chevron — replaces native arrow */}
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)] group-focus-within:text-accent transition-colors duration-200">
              <ChevronDown size={15} aria-hidden="true" />
            </div>
          </>
        ) : (
          /* ── Input ──────────────────────────────────────────────────────── */
          <>
            <input
              id={id}
              type={type}
              value={value}
              onChange={onChange}
              placeholder={placeholder}
              autoComplete={autoComplete}
              disabled={disabled}
              className={fieldClass}
            />
            {rightSlot && (
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                {rightSlot}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}