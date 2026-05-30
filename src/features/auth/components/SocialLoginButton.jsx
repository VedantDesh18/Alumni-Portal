// src/features/auth/components/SocialLoginButton.jsx

/**
 * SocialLoginButton — Generic reusable social OAuth button.
 *
 * Renders the amber/glass ghost style consistent with the AlmaConnect
 * auth theme. Accepts any icon node so it works for Google, GitHub,
 * Apple, LinkedIn, etc.
 *
 * Props:
 *  icon     {ReactNode}  - Provider icon element (SVG / component)
 *  label    {string}     - Button copy, e.g. "Continue with Google"
 *  onClick  {function}   - Click handler (wire to OAuth flow)
 *  disabled {boolean}    - Disables interaction
 *  fullWidth {boolean}   - Stretches to container width (default: true)
 */
export default function SocialLoginButton({
  icon,
  label,
  onClick,
  disabled = false,
  fullWidth = true,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={[
        // Layout
        fullWidth ? "w-full" : "",
        "flex items-center justify-center gap-3",
        "py-3 px-6 rounded-xl",
        // Typography
        "text-sm font-medium text-slate-200",
        // Surface
        "bg-slate-800/50 border border-white/8",
        // States
        "transition-all duration-200",
        "hover:bg-slate-800/80 hover:border-white/15 hover:text-white",
        "active:scale-[0.98]",
        "focus:outline-none focus:ring-2 focus:ring-white/10",
        "focus:ring-offset-2 focus:ring-offset-slate-900",
        "shadow-lg",
        // Disabled
        disabled ? "opacity-50 cursor-not-allowed active:scale-100" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Provider icon */}
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {label}
    </button>
  );
}

// ─── Pre-built Google icon (not in lucide-react) ──────────────────────────────

/**
 * GoogleIcon — Official Google brand SVG (multi-colour).
 * Export from here so any auth form can import it alongside SocialLoginButton.
 */
export function GoogleIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}