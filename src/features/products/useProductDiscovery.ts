import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import {
  listingStateToParams,
  parseProductListingSearch,
  type ProductListingState,
  type ProductSortValue,
} from "./products-listing.utils";

export function useProductDiscovery() {
  const [searchParams, setSearchParams] = useSearchParams();

  const state = useMemo<ProductListingState>(
    () => parseProductListingSearch(searchParams),
    [searchParams],
  );

  const params = useMemo(() => listingStateToParams(state), [state]);

  function updateParams(values: Record<string, string | undefined>) {
    const next = new URLSearchParams(searchParams);

    Object.entries(values).forEach(([key, value]) => {
      if (value === undefined || value === "") {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });

    setSearchParams(next);
  }

  function updateParam(key: string, value?: string) {
    updateParams({ [key]: value });
  }

  function setSort(value: ProductSortValue) {
    updateParam("sort", value);
  }

  function setSearch(value: string) {
    updateParam("search", value);
  }

  function clearFilters() {
    const next = new URLSearchParams(searchParams);
    [
      "categoryId",
      "brandId",
      "collectionId",
      "isFeatured",
      "isNew",
      "isBestSeller",
      "minPrice",
      "maxPrice",
    ].forEach((key) => next.delete(key));
    setSearchParams(next);
  }

  return {
    state,
    params,

    setSort,
    setSearch,

    updateParam,
    updateParams,

    clearFilters,
  };
}
