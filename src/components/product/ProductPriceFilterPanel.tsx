import { useEffect, useState } from "react";

interface ProductPriceFilterPanelProps {
  minPrice?: number;
  maxPrice?: number;
  onApply: (values: { minPrice?: string; maxPrice?: string }) => void;
  onClear: () => void;
}

export function ProductPriceFilterPanel({
  minPrice,
  maxPrice,
  onApply,
  onClear,
}: ProductPriceFilterPanelProps) {
  const [minimum, setMinimum] = useState(minPrice === undefined ? "" : String(minPrice));
  const [maximum, setMaximum] = useState(maxPrice === undefined ? "" : String(maxPrice));

  useEffect(() => {
    setMinimum(minPrice === undefined ? "" : String(minPrice));
    setMaximum(maxPrice === undefined ? "" : String(maxPrice));
  }, [minPrice, maxPrice]);

  const parsedMinimum = minimum.trim() === "" ? undefined : Number(minimum);
  const parsedMaximum = maximum.trim() === "" ? undefined : Number(maximum);
  const hasInvalidValue =
    (parsedMinimum !== undefined && (!Number.isFinite(parsedMinimum) || parsedMinimum < 0)) ||
    (parsedMaximum !== undefined && (!Number.isFinite(parsedMaximum) || parsedMaximum < 0));
  const hasInvalidRange =
    !hasInvalidValue &&
    parsedMinimum !== undefined &&
    parsedMaximum !== undefined &&
    parsedMinimum > parsedMaximum;

  return (
    <form
      aria-label="Filter products by price"
      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
      onSubmit={(event) => {
        event.preventDefault();
        if (hasInvalidValue || hasInvalidRange) return;
        onApply({
          minPrice: minimum.trim() || undefined,
          maxPrice: maximum.trim() || undefined,
        });
      }}
    >
      <h2 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">Price range</h2>
      <div className="flex flex-wrap items-end gap-3">
        <label className="min-w-[140px] flex-1">
          <span className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
            Minimum price (NGN)
          </span>
          <input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={minimum}
            onChange={(event) => setMinimum(event.target.value)}
            placeholder="No minimum"
            className="h-10 w-full rounded-lg border border-[var(--border)] bg-white px-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15"
          />
        </label>

        <label className="min-w-[140px] flex-1">
          <span className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
            Maximum price (NGN)
          </span>
          <input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={maximum}
            onChange={(event) => setMaximum(event.target.value)}
            placeholder="No maximum"
            className="h-10 w-full rounded-lg border border-[var(--border)] bg-white px-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15"
          />
        </label>

        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={hasInvalidValue || hasInvalidRange}
            className="h-10 rounded-lg bg-[var(--brand)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={() => {
              setMinimum("");
              setMaximum("");
              onClear();
            }}
            className="h-10 rounded-lg border border-[var(--border)] bg-white px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            Reset
          </button>
        </div>
      </div>

      {(hasInvalidValue || hasInvalidRange) && (
        <p role="alert" className="mt-3 text-xs text-[var(--error)]">
          {hasInvalidRange
            ? "Minimum price cannot be greater than maximum price."
            : "Enter valid prices greater than or equal to zero."}
        </p>
      )}
    </form>
  );
}
