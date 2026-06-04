export function PrimaryButton({ children, type = "button", onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="rounded-xl bg-accent hover:bg-accent-hover px-4 py-2 text-sm font-semibold text-on-accent transition-all duration-200 active:scale-[0.98] shadow-lg shadow-accent/20 hover:shadow-accent/35 focus:outline-none focus:ring-2 focus:ring-accent/50"
    >
      {children}
    </button>
  );
}
