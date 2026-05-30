export function AppCard({ title, children }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      {title ? <h3 className="mb-3 text-sm font-semibold text-slate-800">{title}</h3> : null}
      {children}
    </section>
  );
}
