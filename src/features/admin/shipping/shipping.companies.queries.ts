import { useQuery } from "@tanstack/react-query";
import { getShippingCompanies, getShippingCompanyRates } from "./shipping.companies.api";

export const shippingCompanyKeys = {
  all: ["shipping-companies"] as const,
  rates: (companyId: string) => ["shipping-companies", companyId, "rates"] as const,
};

export function useShippingCompanies() {
  return useQuery({
    queryKey: shippingCompanyKeys.all,
    queryFn: getShippingCompanies,
    staleTime: 60_000,
  });
}

export function useShippingCompanyRates(companyId: string) {
  return useQuery({
    queryKey: shippingCompanyKeys.rates(companyId),
    queryFn: () => getShippingCompanyRates(companyId),
    enabled: Boolean(companyId),
    staleTime: 60_000,
  });
}
