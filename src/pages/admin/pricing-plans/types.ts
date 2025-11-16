// Types for Admin Pricing Plans API
export interface IBillingCycle {
  cycle: string;
  price: number;
}

export interface IFeature {
  featureId: string;
  name: string;
  enabled: boolean;
  limit?: number | null;
  unit?: string;
}

export interface IUsage {
  maxUsers: number | null;
  storageLimitGB: number | null;
  maxProjects: number | null;
  maxFileSizeMB: number | null;
}

export interface IPricingPlan {
  planId: string;
  planName: string;
  description: string;
  currency: string;
  billingCycles: IBillingCycle[];
  features: IFeature[];
  usage: IUsage;
  recommended: boolean;
  isPopular: boolean;
  note: string;
}

export interface GetPricingPlansRequest {
  page?: number;
  size?: number;
  sort?: string;
  direction?: "ASC" | "DESC";
  recommended?: boolean;
  isPopular?: boolean;
}

export interface PricingPlansPagination {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  hasNext: boolean;
  hasPrevious: boolean;
  first: boolean;
  last: boolean;
}

export interface PricingPlansResponse {
  success: boolean;
  message: string;
  status: string;
  content: IPricingPlan[];
  pagination: PricingPlansPagination;
  contentSize: number;
}

