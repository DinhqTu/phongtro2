// // src/store/slices/contractSlice.ts
// import { StateCreator } from 'zustand';
// import { ContractState, ContractActions } from '../types/store.types';
// import { contractService } from '@/services/api/contract.service';

// export interface ContractSlice extends ContractState, ContractActions {}

// const initialState: ContractState = {
//   contracts: [],
//   selectedContract: null,
//   isLoading: false,
//   error: null,
// };

// export const createContractSlice: StateCreator<ContractSlice> = (set, get) => ({
//   ...initialState,

//   fetchContracts: async () => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = await contractService.getAll();
//       const contracts = response.data;
      
//       set({
//         contracts,
//         isLoading: false,
//       });
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể tải danh sách hợp đồng';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//     }
//   },

//   fetchContractById: async (id: string) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = await contractService.getById(id);
//       const contract = response.data;
      
//       set({
//         selectedContract: contract,
//         isLoading: false,
//       });
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể tải thông tin hợp đồng';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   createContract: async (data) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = await contractService.create(data);
//       const newContract = response.data;
      
//       set((state) => ({
//         contracts: [newContract, ...state.contracts],
//         isLoading: false,
//       }));
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể tạo hợp đồng';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   updateContract: async (id: string, data) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = await contractService.update(id, data);
//       const updatedContract = response.data;
      
//       set((state) => ({
//         contracts: state.contracts.map((c) =>
//           c.id === id ? updatedContract : c
//         ),
//         selectedContract:
//           state.selectedContract?.id === id
//             ? updatedContract
//             : state.selectedContract,
//         isLoading: false,
//       }));
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể cập nhật hợp đồng';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   deleteContract: async (id: string) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       await contractService.delete(id);
      
//       set((state) => ({
//         contracts: state.contracts.filter((c) => c.id !== id),
//         selectedContract:
//           state.selectedContract?.id === id ? null : state.selectedContract,
//         isLoading: false,
//       }));
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể xóa hợp đồng';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },
// });