import axiosInstance, {
  type ApiResponse,
  type PaginatedResponse,
} from "../api/axios.config";

// -----------------------------
// Types
// -----------------------------

export interface IProperty {
  id: string;
  name: string;
  addressLine: string;
  ward: string;
  district: string;
  city: string;
  latitude: number;
  longitude: number;
  status: "available" | "rented" | "maintenance";
  approved: boolean;
  landlordId: string;
  createdAt: string;
  updatedAt: string;
}

export interface PropertyFilters {
  search?: string;
  city?: string;
  district?: string;
  ward?: string;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
  roomType?: string;
  utilities?: string[];
  status?: "available" | "rented" | "maintenance";
  approved?: boolean;
  landlordId?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface CreatePropertyRequest {
  name: string;
  addressLine: string;
  ward: string;
  city: string;
  latitude: number;
  longitude: number;
}

export interface UpdatePropertyRequest extends Partial<CreatePropertyRequest> {
  status?: "available" | "rented" | "maintenance";
}

// -----------------------------
// Service
// -----------------------------
class PropertyService {
  private readonly BASE_PATH = "/landlord/properties";

  async getAll(filters?: PropertyFilters) {
    const res = await axiosInstance.get<
      ApiResponse<PaginatedResponse<IProperty>>
    >(this.BASE_PATH, {
      params: filters,
    });
    return res.data.data;
  }

  async getById(id: string) {
    const res = await axiosInstance.get<ApiResponse<IProperty>>(
      `${this.BASE_PATH}/${id}`
    );
    return res.data;
  }

  async create(data: CreatePropertyRequest) {
    const res = await axiosInstance.post<ApiResponse<IProperty>>(
      this.BASE_PATH,
      data
    );
    console.log({ res });
    return res.data;
  }

  async update(id: string, data: UpdatePropertyRequest) {
    const res = await axiosInstance.put<ApiResponse<IProperty>>(
      `${this.BASE_PATH}/${id}`,
      data
    );
    return res.data;
  }

  async delete(id: string) {
    const res = await axiosInstance.delete<ApiResponse<void>>(
      `${this.BASE_PATH}/${id}`
    );
    return res.data;
  }
}

export const propertyService = new PropertyService();
