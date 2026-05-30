// src/features/auth/components/AuthLayout.jsx

/**
 * AuthLayout — Reusable full-page split-panel shell.
 *
 * Renders a left sidebar (desktop only) and a right content panel.
 * Injects global auth keyframes + font import once, keeping individual
 * components free of layout concerns.
 *
 * Usage:
 *   <AuthLayout sidebar={<AuthSidebar />}>
 *     <LoginForm />
 *   </AuthLayout>
 *
 * Props:
 *  sidebar   {ReactNode} - Left panel content (hidden on mobile)
 *  children  {ReactNode} - Right panel content
 */
export default function AuthLayout({ sidebar, children }) {
  return (
    <>
      {/* ── Global keyframes + font (injected once at layout level) ────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Ensure font tokens flow from Tailwind config:
           tailwind.config.js → theme.extend.fontFamily:
             serif: ['Playfair Display', 'Georgia', 'serif'],
             sans:  ['DM Sans', 'system-ui', 'sans-serif'],
        */
      `}</style>

      <div className="min-h-screen bg-slate-950 flex font-sans antialiased overflow-hidden">

        {/* ── LEFT — Sidebar (desktop only, lg+) ──────────────────────────── */}
        {sidebar && (
          <aside
            className="hidden lg:flex lg:w-[54%] xl:w-[58%] relative flex-col justify-between p-12 xl:p-16 overflow-hidden flex-shrink-0"
            aria-label="Brand sidebar"
          >
            {sidebar}
          </aside>
        )}

        {/* ── RIGHT — Main content panel ──────────────────────────────────── */}
        <main className="flex-1 flex items-center justify-center p-5 sm:p-8 lg:p-12 relative">
          {/* Ambient glow — right panel */}
          <div
            className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute top-0 left-0 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"
            aria-hidden="true"
          />

          {children}
        </main>
      </div>
    </>
  );
}