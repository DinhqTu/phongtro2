import axiosInstance, { type ApiResponse } from "../api/axios.config";

// -----------------------------
// Types
// -----------------------------

export interface IUnit {
  code: string;
  areaSqM: number;
  bedrooms: number;
  bathrooms: number;
  baseRent: number;
}

export interface CreateUnitRequest {
  code: string;
  areaSqM: number;
  bedrooms: number;
  bathrooms: number;
  baseRent: number;
}

// -----------------------------
// Service
// -----------------------------
class UnitService {
  private readonly BASE_PATH = "/landlord/properties";

  async getByProperty(id: string) {
    const res = await axiosInstance.get<ApiResponse<IUnit>>(
      `${this.BASE_PATH}/${id}/units`
    );
    return res.data;
  }

  async create(propertyId: string, data: CreateUnitRequest) {
    const res = await axiosInstance.post<ApiResponse<IUnit>>(
      this.BASE_PATH + "/" + propertyId + "/units",
      data
    );
    console.log({ res });
    return res.data;
  }
}

export const unitService = new UnitService();
