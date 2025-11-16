// // src/services/api/property.service.ts
// import axios, { ApiResponse, PaginatedResponse } from './axios.config';
// import { Property } from '@/store/types/store.types';

// export interface PropertyFilters {
//   search?: string;
//   city?: string;
//   district?: string;
//   ward?: string;
//   minPrice?: number;
//   maxPrice?: number;
//   minArea?: number;
//   maxArea?: number;
//   roomType?: string;
//   utilities?: string[];
//   status?: 'available' | 'rented' | 'maintenance';
//   approved?: boolean;
//   landlordId?: string;
//   page?: number;
//   limit?: number;
//   sortBy?: string;
//   sortOrder?: 'asc' | 'desc';
// }

// export interface CreatePropertyRequest {
//   title: string;
//   description: string;
//   address: {
//     street: string;
//     ward: string;
//     district: string;
//     city: string;
//   };
//   price: number;
//   area: number;
//   roomType: string;
//   images: string[];
//   utilities: string[];
// }

// export interface UpdatePropertyRequest extends Partial<CreatePropertyRequest> {
//   status?: 'available' | 'rented' | 'maintenance';
// }

// class PropertyService {
//   private readonly BASE_PATH = '/properties';

//   /**
//    * Get all properties with filters
//    */
//   async getAll(filters?: PropertyFilters) {
//     return axios.get<ApiResponse<PaginatedResponse<Property>>>(
//       this.BASE_PATH,
//       { params: filters }
//     );
//   }

//   /**
//    * Get property by ID
//    */
//   async getById(id: string) {
//     return axios.get<ApiResponse<Property>>(`${this.BASE_PATH}/${id}`);
//   }

//   /**
//    * Create new property
//    */
//   async create(data: CreatePropertyRequest) {
//     return axios.post<ApiResponse<Property>>(this.BASE_PATH, data);
//   }

//   /**
//    * Update property
//    */
//   async update(id: string, data: UpdatePropertyRequest) {
//     return axios.put<ApiResponse<Property>>(`${this.BASE_PATH}/${id}`, data);
//   }

//   /**
//    * Delete property
//    */
//   async delete(id: string) {
//     return axios.delete<ApiResponse<void>>(`${this.BASE_PATH}/${id}`);
//   }

//   /**
//    * Get properties by landlord
//    */
//   async getByLandlord(landlordId: string, filters?: PropertyFilters) {
//     return axios.get<ApiResponse<PaginatedResponse<Property>>>(
//       `${this.BASE_PATH}/landlord/${landlordId}`,
//       { params: filters }
//     );
//   }

//   /**
//    * Get my properties (current landlord)
//    */
//   async getMyProperties(filters?: PropertyFilters) {
//     return axios.get<ApiResponse<PaginatedResponse<Property>>>(
//       `${this.BASE_PATH}/my-properties`,
//       { params: filters }
//     );
//   }

//   /**
//    * Update property status
//    */
//   async updateStatus(
//     id: string,
//     status: 'available' | 'rented' | 'maintenance'
//   ) {
//     return axios.patch<ApiResponse<Property>>(
//       `${this.BASE_PATH}/${id}/status`,
//       { status }
//     );
//   }

//   /**
//    * Upload property images
//    */
//   async uploadImages(id: string, files: File[]) {
//     const formData = new FormData();
//     files.forEach((file) => {
//       formData.append('images', file);
//     });

//     return axios.post<ApiResponse<{ images: string[] }>>(
//       `${this.BASE_PATH}/${id}/images`,
//       formData,
//       {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       }
//     );
//   }

//   /**
//    * Delete property image
//    */
//   async deleteImage(id: string, imageUrl: string) {
//     return axios.delete<ApiResponse<void>>(
//       `${this.BASE_PATH}/${id}/images`,
//       { data: { imageUrl } }
//     );
//   }

//   /**
//    * Get similar properties
//    */
//   async getSimilar(id: string, limit: number = 5) {
//     return axios.get<ApiResponse<Property[]>>(
//       `${this.BASE_PATH}/${id}/similar`,
//       { params: { limit } }
//     );
//   }

//   /**
//    * Get featured properties
//    */
//   async getFeatured(limit: number = 10) {
//     return axios.get<ApiResponse<Property[]>>(`${this.BASE_PATH}/featured`, {
//       params: { limit },
//     });
//   }

//   /**
//    * Search properties
//    */
//   async search(query: string, filters?: PropertyFilters) {
//     return axios.get<ApiResponse<PaginatedResponse<Property>>>(
//       `${this.BASE_PATH}/search`,
//       {
//         params: { q: query, ...filters },
//       }
//     );
//   }

//   /**
//    * Get property statistics
//    */
//   async getStatistics(landlordId?: string) {
//     return axios.get<
//       ApiResponse<{
//         total: number;
//         available: number;
//         rented: number;
//         maintenance: number;
//         totalRevenue: number;
//       }>
//     >(`${this.BASE_PATH}/statistics`, {
//       params: { landlordId },
//     });
//   }

//   // Admin endpoints
//   /**
//    * Approve property (Admin only)
//    */
//   async approve(id: string) {
//     return axios.patch<ApiResponse<Property>>(
//       `${this.BASE_PATH}/${id}/approve`
//     );
//   }

//   /**
//    * Reject property (Admin only)
//    */
//   async reject(id: string, reason: string) {
//     return axios.patch<ApiResponse<Property>>(
//       `${this.BASE_PATH}/${id}/reject`,
//       { reason }
//     );
//   }

//   /**
//    * Get pending properties (Admin only)
//    */
//   async getPending(filters?: PropertyFilters) {
//     return axios.get<ApiResponse<PaginatedResponse<Property>>>(
//       `${this.BASE_PATH}/pending`,
//       { params: filters }
//     );
//   }
// }

// export const propertyService = new PropertyService();