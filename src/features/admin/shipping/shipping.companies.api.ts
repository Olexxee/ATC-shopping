import { api } from "../../../lib/api";

export interface ShippingCompany {
  id: string;
  name: string;
  code: string;
  contactName?: string | null;
  email?: string | null;
  phone?: string | null;
  website?: string | null;
  notes?: string | null;
  isActive: boolean;
  rates?: ShippingCompanyRate[];
}

export interface ShippingCompanyRate {
  id: string;
  companyId: string;
  method: "AIR" | "SEA";
  ratePerKg: number | string | null;
  ratePerCBM: number | string | null;
  baseCharge: number | string;
  handlingFee: number | string;
  minCharge: number | string;
  currency: "NGN";
  effectiveFrom: string;
  effectiveUntil?: string | null;
  isActive: boolean;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface CreateShippingCompanyPayload {
  name: string;
  code: string;
  contactName?: string;
  email?: string;
  phone?: string;
  website?: string;
  notes?: string;
}

export interface CreateShippingCompanyRatePayload {
  method: "AIR" | "SEA";
  ratePerKg?: number;
  ratePerCBM?: number;
  baseCharge?: number;
  handlingFee?: number;
  minCharge?: number;
  currency?: "NGN";
  effectiveFrom?: string;
  effectiveUntil?: string | null;
  isActive?: boolean;
}

export async function getShippingCompanies(): Promise<ShippingCompany[]> {
  const response = await api.get<ApiResponse<ShippingCompany[]>>("/api/shipping/companies");
  return response.data.data;
}

export async function createShippingCompany(payload: CreateShippingCompanyPayload) {
  const response = await api.post<ApiResponse<ShippingCompany>>("/api/shipping/companies", payload);
  return response.data.data;
}

export async function updateShippingCompany(id: string, payload: Partial<ShippingCompany>) {
  const response = await api.patch<ApiResponse<ShippingCompany>>(`/api/shipping/companies/${id}`, payload);
  return response.data.data;
}

export async function getShippingCompanyRates(companyId: string): Promise<ShippingCompanyRate[]> {
  const response = await api.get<ApiResponse<ShippingCompanyRate[]>>(`/api/shipping/companies/${companyId}/rates`);
  return response.data.data;
}

export async function createShippingCompanyRate(companyId: string, payload: CreateShippingCompanyRatePayload) {
  const response = await api.post<ApiResponse<ShippingCompanyRate>>(`/api/shipping/companies/${companyId}/rates`, payload);
  return response.data.data;
}

export async function updateShippingCompanyRate(rateId: string, payload: Partial<CreateShippingCompanyRatePayload>) {
  const response = await api.patch<ApiResponse<ShippingCompanyRate>>(`/api/shipping/rates/${rateId}`, payload);
  return response.data.data;
}
