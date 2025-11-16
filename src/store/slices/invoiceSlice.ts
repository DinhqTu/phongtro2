// // src/store/slices/invoiceSlice.ts
// import { StateCreator } from 'zustand';
// import { InvoiceState, InvoiceActions } from '../types/store.types';
// import { invoiceService } from '@/services/api/invoice.service';

// export interface InvoiceSlice extends InvoiceState, InvoiceActions {}

// const initialState: InvoiceState = {
//   invoices: [],
//   selectedInvoice: null,
//   isLoading: false,
//   error: null,
//   statistics: {
//     totalRevenue: 0,
//     paidInvoices: 0,
//     unpaidInvoices: 0,
//     overdueInvoices: 0,
//   },
// };

// export const createInvoiceSlice: StateCreator<InvoiceSlice> = (set, get) => ({
//   ...initialState,

//   fetchInvoices: async (contractId?: string) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = contractId
//         ? await invoiceService.getByContract(contractId)
//         : await invoiceService.getAll();
      
//       const invoices = response.data;
      
//       set({
//         invoices,
//         isLoading: false,
//       });
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể tải danh sách hóa đơn';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//     }
//   },

//   fetchInvoiceById: async (id: string) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = await invoiceService.getById(id);
//       const invoice = response.data;
      
//       set({
//         selectedInvoice: invoice,
//         isLoading: false,
//       });
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể tải thông tin hóa đơn';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   createInvoice: async (data) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = await invoiceService.create(data);
//       const newInvoice = response.data;
      
//       set((state) => ({
//         invoices: [newInvoice, ...state.invoices],
//         isLoading: false,
//       }));
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể tạo hóa đơn';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   updateInvoice: async (id: string, data) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = await invoiceService.update(id, data);
//       const updatedInvoice = response.data;
      
//       set((state) => ({
//         invoices: state.invoices.map((inv) =>
//           inv.id === id ? updatedInvoice : inv
//         ),
//         selectedInvoice:
//           state.selectedInvoice?.id === id
//             ? updatedInvoice
//             : state.selectedInvoice,
//         isLoading: false,
//       }));
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể cập nhật hóa đơn';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   deleteInvoice: async (id: string) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       await invoiceService.delete(id);
      
//       set((state) => ({
//         invoices: state.invoices.filter((inv) => inv.id !== id),
//         selectedInvoice:
//           state.selectedInvoice?.id === id ? null : state.selectedInvoice,
//         isLoading: false,
//       }));
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể xóa hóa đơn';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   fetchStatistics: async () => {
//     try {
//       const response = await invoiceService.getStatistics();
//       const statistics = response.data;
      
//       set({ statistics });
//     } catch (error: any) {
//       console.error('Không thể tải thống kê:', error);
//     }
//   },
// });