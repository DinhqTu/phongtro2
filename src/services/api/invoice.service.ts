// // src/services/api/invoice.service.ts
// import axios, { ApiResponse, PaginatedResponse } from './axios.config';
// import { Invoice } from '@/store/types/store.types';

// export interface CreateInvoiceRequest {
//   contractId: string;
//   month: number;
//   year: number;
//   electricityUsage: number;
//   waterUsage: number;
//   otherFees?: number;
//   dueDate: string;
//   notes?: string;
// }

// export interface UpdateInvoiceRequest extends Partial<CreateInvoiceRequest> {
//   status?: 'unpaid' | 'partial' | 'paid' | 'overdue';
//   paidAmount?: number;
//   paymentDate?: string;
// }

// export interface InvoiceFilters {
//   contractId?: string;
//   landlordId?: string;
//   tenantId?: string;
//   status?: 'unpaid' | 'partial' | 'paid' | 'overdue';
//   month?: number;
//   year?: number;
//   fromDate?: string;
//   toDate?: string;
//   page?: number;
//   limit?: number;
// }

// export interface PaymentRequest {
//   invoiceId: string;
//   amount: number;
//   paymentMethod: 'cash' | 'transfer' | 'online';
//   transactionId?: string;
//   notes?: string;
// }

// class InvoiceService {
//   private readonly BASE_PATH = '/invoices';

//   /**
//    * Get all invoices with filters
//    */
//   async getAll(filters?: InvoiceFilters) {
//     return axios.get<ApiResponse<PaginatedResponse<Invoice>>>(
//       this.BASE_PATH,
//       { params: filters }
//     );
//   }

//   /**
//    * Get invoice by ID
//    */
//   async getById(id: string) {
//     return axios.get<ApiResponse<Invoice>>(`${this.BASE_PATH}/${id}`);
//   }

//   /**
//    * Create new invoice
//    */
//   async create(data: CreateInvoiceRequest) {
//     return axios.post<ApiResponse<Invoice>>(this.BASE_PATH, data);
//   }

//   /**
//    * Update invoice
//    */
//   async update(id: string, data: UpdateInvoiceRequest) {
//     return axios.put<ApiResponse<Invoice>>(`${this.BASE_PATH}/${id}`, data);
//   }

//   /**
//    * Delete invoice
//    */
//   async delete(id: string) {
//     return axios.delete<ApiResponse<void>>(`${this.BASE_PATH}/${id}`);
//   }

//   /**
//    * Get invoices by contract
//    */
//   async getByContract(contractId: string) {
//     return axios.get<ApiResponse<Invoice[]>>(
//       `${this.BASE_PATH}/contract/${contractId}`
//     );
//   }

//   /**
//    * Get my invoices (current user - landlord or tenant)
//    */
//   async getMyInvoices(filters?: InvoiceFilters) {
//     return axios.get<ApiResponse<PaginatedResponse<Invoice>>>(
//       `${this.BASE_PATH}/my-invoices`,
//       { params: filters }
//     );
//   }

//   /**
//    * Mark invoice as paid
//    */
//   async markAsPaid(id: string, data: PaymentRequest) {
//     return axios.post<ApiResponse<Invoice>>(
//       `${this.BASE_PATH}/${id}/pay`,
//       data
//     );
//   }

//   /**
//    * Record partial payment
//    */
//   async recordPartialPayment(id: string, amount: number, notes?: string) {
//     return axios.post<ApiResponse<Invoice>>(
//       `${this.BASE_PATH}/${id}/partial-payment`,
//       { amount, notes }
//     );
//   }

//   /**
//    * Send invoice reminder
//    */
//   async sendReminder(id: string) {
//     return axios.post<ApiResponse<void>>(
//       `${this.BASE_PATH}/${id}/send-reminder`
//     );
//   }

//   /**
//    * Get invoice statistics
//    */
//   async getStatistics(landlordId?: string, year?: number) {
//     return axios.get<
//       ApiResponse<{
//         totalRevenue: number;
//         paidInvoices: number;
//         unpaidInvoices: number;
//         overdueInvoices: number;
//         partialInvoices: number;
//         totalPaid: number;
//         totalUnpaid: number;
//         monthlyRevenue: Array<{ month: number; revenue: number }>;
//       }>
//     >(`${this.BASE_PATH}/statistics`, {
//       params: { landlordId, year },
//     });
//   }

//   /**
//    * Get overdue invoices
//    */
//   async getOverdue(landlordId?: string) {
//     return axios.get<ApiResponse<Invoice[]>>(`${this.BASE_PATH}/overdue`, {
//       params: { landlordId },
//     });
//   }

//   /**
//    * Get unpaid invoices
//    */
//   async getUnpaid(landlordId?: string) {
//     return axios.get<ApiResponse<Invoice[]>>(`${this.BASE_PATH}/unpaid`, {
//       params: { landlordId },
//     });
//   }

//   /**
//    * Generate invoice PDF
//    */
//   async generatePDF(id: string) {
//     return axios.get<Blob>(`${this.BASE_PATH}/${id}/pdf`, {
//       responseType: 'blob',
//     });
//   }

//   /**
//    * Send invoice email
//    */
//   async sendEmail(id: string) {
//     return axios.post<ApiResponse<void>>(`${this.BASE_PATH}/${id}/send-email`);
//   }

//   /**
//    * Auto-generate invoice for contract
//    */
//   async autoGenerate(contractId: string, month: number, year: number) {
//     return axios.post<ApiResponse<Invoice>>(
//       `${this.BASE_PATH}/auto-generate`,
//       { contractId, month, year }
//     );
//   }

//   /**
//    * Batch generate invoices for multiple contracts
//    */
//   async batchGenerate(contractIds: string[], month: number, year: number) {
//     return axios.post<ApiResponse<Invoice[]>>(
//       `${this.BASE_PATH}/batch-generate`,
//       { contractIds, month, year }
//     );
//   }

//   /**
//    * Export invoices to Excel
//    */
//   async exportToExcel(filters?: InvoiceFilters) {
//     return axios.get<Blob>(`${this.BASE_PATH}/export`, {
//       params: filters,
//       responseType: 'blob',
//     });
//   }

//   /**
//    * Get payment history
//    */
//   async getPaymentHistory(invoiceId: string) {
//     return axios.get<
//       ApiResponse<
//         Array<{
//           id: string;
//           amount: number;
//           paymentMethod: string;
//           transactionId?: string;
//           notes?: string;
//           createdAt: string;
//         }>
//       >
//     >(`${this.BASE_PATH}/${invoiceId}/payment-history`);
//   }
// }

// export const invoiceService = new InvoiceService();