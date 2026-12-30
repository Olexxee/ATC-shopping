import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createShippingCompany,
  createShippingCompanyRate,
  updateShippingCompany,
  updateShippingCompanyRate,
  type CreateShippingCompanyPayload,
  type CreateShippingCompanyRatePayload,
} from "./shipping.companies.api";
import { shippingCompanyKeys } from "./shipping.companies.queries";

export function useCreateShippingCompany() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateShippingCompanyPayload) => createShippingCompany(payload),
    onSuccess: () => client.invalidateQueries({ queryKey: shippingCompanyKeys.all }),
  });
}

export function useUpdateShippingCompany() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: { isActive?: boolean } }) =>
      updateShippingCompany(id, payload),
    onSuccess: () => client.invalidateQueries({ queryKey: shippingCompanyKeys.all }),
  });
}

export function useCreateShippingCompanyRate() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ companyId, payload }: { companyId: string; payload: CreateShippingCompanyRatePayload }) =>
      createShippingCompanyRate(companyId, payload),
    onSuccess: (_data, variables) => client.invalidateQueries({ queryKey: shippingCompanyKeys.rates(variables.companyId) }),
  });
}

export function useUpdateShippingCompanyRate() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ rateId, companyId, payload }: { rateId: string; companyId: string; payload: { isActive: boolean } }) =>
      updateShippingCompanyRate(rateId, payload),
    onSuccess: (_data, variables) => client.invalidateQueries({ queryKey: shippingCompanyKeys.rates(variables.companyId) }),
  });
}
