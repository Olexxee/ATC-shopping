import { useState } from "react";
import { Plus, Truck } from "lucide-react";
import {
  useCreateShippingCompany,
  useCreateShippingCompanyRate,
  useUpdateShippingCompany,
  useUpdateShippingCompanyRate,
} from "../shipping.companies.mutations";
import { useShippingCompanies, useShippingCompanyRates } from "../shipping.companies.queries";

const money = (value: number | string | null | undefined) =>
  value == null ? "—" : `₦${Number(value).toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;

export function ShippingCompaniesPanel() {
  const { data: companies = [], isLoading, isError } = useShippingCompanies();
  const [selectedId, setSelectedId] = useState("");
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [method, setMethod] = useState<"AIR" | "SEA">("AIR");
  const [unitRate, setUnitRate] = useState("");
  const [baseCharge, setBaseCharge] = useState("0");
  const [handlingFee, setHandlingFee] = useState("0");
  const [minCharge, setMinCharge] = useState("0");
  const createCompany = useCreateShippingCompany();
  const updateCompany = useUpdateShippingCompany();
  const createRate = useCreateShippingCompanyRate();
  const updateRate = useUpdateShippingCompanyRate();
  const selectedCompany = companies.find((company) => company.id === selectedId) ?? companies[0];
  const companyId = selectedCompany?.id ?? "";
  const { data: rates = [], isLoading: ratesLoading } = useShippingCompanyRates(companyId);

  async function submitCompany(event: React.FormEvent) {
    event.preventDefault();
    const company = await createCompany.mutateAsync({ name: name.trim(), code: code.trim().toUpperCase() });
    setSelectedId(company.id);
    setName("");
    setCode("");
    setShowCompanyForm(false);
  }

  async function submitRate(event: React.FormEvent) {
    event.preventDefault();
    if (!companyId) return;
    await createRate.mutateAsync({
      companyId,
      payload: {
        method,
        ...(method === "AIR" ? { ratePerKg: Number(unitRate) } : { ratePerCBM: Number(unitRate) }),
        baseCharge: Number(baseCharge || 0),
        handlingFee: Number(handlingFee || 0),
        minCharge: Number(minCharge || 0),
        currency: "NGN",
        isActive: true,
      },
    });
    setUnitRate("");
    setBaseCharge("0");
    setHandlingFee("0");
    setMinCharge("0");
  }

  if (isLoading) return <div className="h-48 animate-pulse rounded-xl bg-neutral-100" />;
  if (isError) return <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">Carrier settings could not be loaded.</div>;

  return (
    <section className="space-y-5 rounded-xl border border-neutral-200 bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-950 text-white"><Truck size={19} /></div>
          <div>
            <h2 className="text-lg font-semibold text-neutral-950">Shipping companies</h2>
            <p className="text-sm text-neutral-500">Manage Nigerian air and sea carrier rates. One active rate per company and method.</p>
          </div>
        </div>
        <button type="button" onClick={() => setShowCompanyForm((value) => !value)} className="inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-3 py-2 text-sm font-medium text-white"><Plus size={15} /> Add company</button>
      </div>

      {showCompanyForm && (
        <form onSubmit={submitCompany} className="grid gap-3 rounded-lg bg-neutral-50 p-4 sm:grid-cols-[1fr_180px_auto]">
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Company name" required className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm" />
          <input value={code} onChange={(event) => setCode(event.target.value)} placeholder="Unique code" required className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm uppercase" />
          <button disabled={createCompany.isPending} className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50">Save company</button>
        </form>
      )}

      {companies.length === 0 ? (
        <p className="rounded-lg border border-dashed border-neutral-300 p-6 text-center text-sm text-neutral-500">No shipping companies configured yet.</p>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.8fr)]">
          <div className="space-y-2">
            {companies.map((company) => (
              <button key={company.id} type="button" onClick={() => setSelectedId(company.id)} className={`w-full rounded-lg border p-3 text-left ${company.id === companyId ? "border-neutral-900 bg-neutral-50" : "border-neutral-200"}`}>
                <span className="block text-sm font-semibold text-neutral-900">{company.name}</span>
                <span className="mt-1 block text-xs text-neutral-500">{company.code} · {company.isActive ? "Active" : "Inactive"}</span>
              </button>
            ))}
          </div>
          {selectedCompany && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div><h3 className="font-semibold text-neutral-900">{selectedCompany.name}</h3><p className="text-xs text-neutral-500">Carrier profile and rate history</p></div>
                <button type="button" onClick={() => updateCompany.mutate({ id: selectedCompany.id, payload: { isActive: !selectedCompany.isActive } })} className="rounded-lg border border-neutral-300 px-3 py-2 text-xs font-medium text-neutral-700">{selectedCompany.isActive ? "Deactivate company" : "Activate company"}</button>
              </div>

              <form onSubmit={submitRate} className="grid gap-3 rounded-lg bg-neutral-50 p-4 sm:grid-cols-2">
                <div className="sm:col-span-2"><h4 className="text-sm font-semibold text-neutral-800">Add a rate</h4><p className="text-xs text-neutral-500">Activating a new rate replaces the currently active rate for this company and method. Previous rates remain in history.</p></div>
                <select value={method} onChange={(event) => setMethod(event.target.value as "AIR" | "SEA")} className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"><option value="AIR">Air · per chargeable kg</option><option value="SEA">Sea · per CBM</option></select>
                <input type="number" min="0.01" step="0.01" required value={unitRate} onChange={(event) => setUnitRate(event.target.value)} placeholder={method === "AIR" ? "Rate per kg (₦)" : "Rate per CBM (₦)"} className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm" />
                <input type="number" min="0" step="0.01" value={baseCharge} onChange={(event) => setBaseCharge(event.target.value)} placeholder="Base charge (₦)" className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm" />
                <input type="number" min="0" step="0.01" value={handlingFee} onChange={(event) => setHandlingFee(event.target.value)} placeholder="Handling fee (₦)" className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm" />
                <input type="number" min="0" step="0.01" value={minCharge} onChange={(event) => setMinCharge(event.target.value)} placeholder="Minimum charge (₦)" className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm" />
                <button disabled={createRate.isPending || !selectedCompany.isActive} className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50">Save {method} rate</button>
              </form>

              <div className="overflow-x-auto rounded-lg border border-neutral-200">
                <table className="w-full min-w-[560px] text-sm">
                  <thead className="bg-neutral-50 text-left text-xs text-neutral-500"><tr><th className="px-3 py-3">Method</th><th className="px-3 py-3">Unit rate</th><th className="px-3 py-3">Base / handling / min</th><th className="px-3 py-3">Effective</th><th className="px-3 py-3">Status</th><th className="px-3 py-3"></th></tr></thead>
                  <tbody>
                    {ratesLoading ? <tr><td colSpan={6} className="p-5 text-center text-neutral-500">Loading rates…</td></tr> : rates.length === 0 ? <tr><td colSpan={6} className="p-5 text-center text-neutral-500">No rates configured.</td></tr> : rates.map((rate) => (
                      <tr key={rate.id} className="border-t border-neutral-100">
                        <td className="px-3 py-3 font-medium">{rate.method}</td>
                        <td className="px-3 py-3">{rate.method === "AIR" ? `${money(rate.ratePerKg)} / kg` : `${money(rate.ratePerCBM)} / CBM`}</td>
                        <td className="px-3 py-3 text-xs text-neutral-600">{money(rate.baseCharge)} / {money(rate.handlingFee)} / {money(rate.minCharge)}</td>
                        <td className="px-3 py-3 text-xs text-neutral-600">{new Date(rate.effectiveFrom).toLocaleDateString("en-NG")}</td>
                        <td className="px-3 py-3">{rate.isActive ? "Active" : "Inactive"}</td>
                        <td className="px-3 py-3 text-right"><button type="button" onClick={() => updateRate.mutate({ rateId: rate.id, companyId, payload: { isActive: !rate.isActive } })} className="text-xs font-medium text-neutral-700 underline">{rate.isActive ? "Deactivate" : "Activate"}</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
