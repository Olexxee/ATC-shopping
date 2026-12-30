import { Link } from "react-router-dom";

export function Logo() {
  return (
    <Link
      to="/"
      className="inline-flex shrink-0 items-baseline gap-1.5 tracking-tight"
      aria-label="ATC Shopping home"
    >
      <span className="text-2xl font-extrabold text-[var(--brand)]">ATC</span>
      <span className="text-sm font-semibold text-[var(--text-primary)]">
        Shopping
      </span>
      <span
        aria-hidden="true"
        className="mb-0.5 h-2 w-2 rounded-full bg-[var(--accent)]"
      />
    </Link>
  );
}
