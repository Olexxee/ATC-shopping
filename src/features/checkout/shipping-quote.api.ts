import { api } from "../../lib/api";

export interface ShippingQuoteOption {
  id: string;
  companyId: string;
  companyName: string;
  method: "AIR" | "SEA";
  shippingCost: number;
  currency: "NGN";
  baseCharge: number;
  handlingFee: number;
  minimumApplied: boolean;
}

export interface ShippingQuoteGroup {
  method: "AIR" | "SEA";
  metrics: {
    totalCBM: number;
    totalActualWeight: number;
    totalChargeableWeight: number;
    subtotal: number;
  };
  options: ShippingQuoteOption[];
}

export interface CustomerShippingQuote {
  id: string;
  currency: "NGN";
  subtotal: number;
  localShippingCost: number;
  expiresAt: string;
  status: string;
  groups: ShippingQuoteGroup[];
  unavailableMethods: Array<"AIR" | "SEA">;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export async function createCustomerShippingQuote(addressId: string) {
  const response = await api.post<ApiResponse<CustomerShippingQuote>>(
    "/api/shipping/quotes",
    { addressId },
  );
  return response.data.data;
}
