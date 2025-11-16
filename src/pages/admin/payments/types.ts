// Types for Admin Payments API
export interface IPayment {
  payment_id: string;
  invoice_id: string;
  tenant_id: string;
  provider: string;
  provider_txn_id: string;
  amount: number;
  status: string;
  created_at: string;
  succeeded_at: string | null;
  invoice: {
    cycle_month: string;
    subtotal: number;
    tax_amount: number;
    total_amount: number;
    due_at: string;
    items: Array<{
      description: string;
      quantity: number;
      unit_price: number;
    }>;
  };
}

export interface GetPaymentsRequest {
  page?: number;
  size?: number;
  sort?: string;
  direction?: "ASC" | "DESC";
  status?: string;
  provider?: string;
}

export interface PaymentsPagination {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  hasNext: boolean;
  hasPrevious: boolean;
  first: boolean;
  last: boolean;
}

export interface PaymentsResponse {
  success: boolean;
  message: string;
  status: string;
  content: IPayment[];
  pagination: PaymentsPagination;
  contentSize: number;
}

