import axiosInstance from "./axios.config";
import type {
  GetListingsRequest,
  ListingsResponse,
} from "@/pages/admin/listings/types";

class ListingService {
  private readonly BASE_PATH = "/admin/listings";

  /**
   * Get all listings with filters and pagination (Admin only)
   */
  async getListings(params?: GetListingsRequest) {
    // API returns ListingsResponse directly (not wrapped in ApiResponse)
    return axiosInstance.get<ListingsResponse>(`${this.BASE_PATH}`, {
      params: {
        page: params?.page ?? 0,
        size: params?.size ?? 10,
        sort: params?.sort ?? "createdAt",
        direction: params?.direction ?? "DESC",
        ...(params?.status && { status: params.status }),
      },
    });
  }
}

export const listingService = new ListingService();
