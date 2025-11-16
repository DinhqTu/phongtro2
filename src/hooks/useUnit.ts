import {
  unitService,
  type CreateUnitRequest,
} from "@/services/api/unit.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner"; // or your toast library

// -----------------------------
// Query Keys
// -----------------------------
export const unitKeys = {
  all: ["units"] as const,
  byProperty: (propertyId: string) => ["units", propertyId] as const,
};

// -----------------------------
// Hooks
// -----------------------------

/**
 * Hook to fetch units by property ID
 */
export function useUnits(propertyId: string) {
  return useQuery({
    queryKey: unitKeys.byProperty(propertyId),
    queryFn: () => unitService.getByProperty(propertyId),
    enabled: !!propertyId,
  });
}

/**
 * Hook to create a new unit
 */
export function useCreateUnit(propertyId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateUnitRequest) =>
      unitService.create(propertyId, data),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({
        queryKey: unitKeys.byProperty(propertyId),
      });
      toast.success("Thêm phòng mới thành công!");
    },
    onError: (error: unknown) => {
      console.error("Error creating unit:", error);
      toast.error(error?.response?.data?.message || "Lỗi khi thêm phòng!");
    },
  });
}
