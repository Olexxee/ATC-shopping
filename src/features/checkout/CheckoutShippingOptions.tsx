import type { CustomerShippingQuote } from "./shipping-quote.api";

interface Props {
  quote?: CustomerShippingQuote | null;
  selected: Partial<Record<"AIR" | "SEA", string>>;
  loading: boolean;
  error?: string;
  onGenerate: () => void;
  onSelect: (method: "AIR" | "SEA", optionId: string) => void;
}

const money = (value: number) => `₦${value.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function CheckoutShippingOptions({ quote, selected, loading, error, onGenerate, onSelect }: Props) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-gray-900">Shipping options</h2>
          <p className="mt-1 text-sm text-gray-500">Compare carriers independently for air and sea shipments. Local delivery is priced separately.</p>
        </div>
        <button type="button" onClick={onGenerate} disabled={loading} className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
          {loading ? "Calculating…" : quote ? "Refresh quote" : "Get shipping options"}
        </button>
      </div>

      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      {!quote ? (
        <p className="mt-4 text-sm text-gray-500">Generate a quote after selecting your delivery address to see available carrier prices.</p>
      ) : (
        <div className="mt-5 space-y-5">
          <div className="flex flex-wrap justify-between gap-2 rounded-lg bg-gray-50 p-3 text-sm">
            <span className="text-gray-600">Local shipping</span>
            <strong className="text-gray-900">{money(quote.localShippingCost)}</strong>
          </div>
          {quote.groups.map((group) => (
            <div key={group.method}>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900">{group.method} shipment</h3>
                <span className="text-xs text-gray-500">{group.metrics.totalCBM.toFixed(4)} CBM · {group.metrics.totalChargeableWeight.toFixed(2)} kg chargeable</span>
              </div>
              {group.options.length === 0 ? (
                <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">No active carrier rates are configured for {group.method}. Checkout is unavailable for this shipment until an admin adds a rate.</p>
              ) : (
                <div className="space-y-2">
                  {group.options.map((option) => (
                    <label key={option.id} className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-3 ${selected[group.method] === option.id ? "border-gray-900 bg-gray-50 ring-1 ring-gray-900" : "border-gray-200"}`}>
                      <span className="flex min-w-0 items-center gap-3">
                        <input type="radio" name={group.method} value={option.id} checked={selected[group.method] === option.id} onChange={() => onSelect(group.method, option.id)} />
                        <span className="min-w-0"><span className="block text-sm font-medium text-gray-900">{option.companyName}</span><span className="block text-xs text-gray-500">{option.minimumApplied ? "Minimum charge applied" : "Calculated from shipment size"}</span></span>
                      </span>
                      <strong className="shrink-0 text-sm text-gray-900">{money(option.shippingCost)}</strong>
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}
          <p className="text-xs text-gray-500">Quote expires {new Date(quote.expiresAt).toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit" })}. If your cart or address changes, generate a new quote.</p>
        </div>
      )}
    </section>
  );
}
