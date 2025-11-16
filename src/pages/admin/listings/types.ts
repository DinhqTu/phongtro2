// Types for Admin Listings API
export interface IListing {
  id: number;
  unitId: number;
  landlordId: number;
  title: string;
  description: string;
  listedPrice: number;
  isPublic: boolean;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface GetListingsRequest {
  page?: number;
  size?: number;
  sort?: string;
  direction?: "ASC" | "DESC";
  status?: string;
}

export interface ListingsPagination {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  hasNext: boolean;
  hasPrevious: boolean;
  first: boolean;
  last: boolean;
}

export interface ListingsResponse {
  success: boolean;
  message: string;
  status: string;
  content: IListing[];
  pagination: ListingsPagination;
  contentSize: number;
}
