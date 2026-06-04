export function AppCard({ title, children }) {
  return (
    <section className="rounded-lg border border-default bg-surface backdrop-blur-md p-4 transition-colors duration-300">
      {title ? <h3 className="mb-3 text-sm font-semibold text-primary">{title}</h3> : null}
      {children}
    </section>
  );
}
