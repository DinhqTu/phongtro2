import { listingService } from "@/services/api/listing.service";
import { useQuery } from "@tanstack/react-query";
import type { GetListingsRequest } from "@/pages/admin/listings/types";

// Query Keys
export const listingKeys = {
  all: ["listings"] as const,
  list: (params?: GetListingsRequest) =>
    [...listingKeys.all, "list", params] as const,
};

// Queries
export const useListings = (params?: GetListingsRequest) => {
  return useQuery({
    queryKey: listingKeys.list(params),
    queryFn: async () => {
      const response = await listingService.getListings(params);
      // response.data is ListingsResponse directly
      return response.data;
    },
  });
};
