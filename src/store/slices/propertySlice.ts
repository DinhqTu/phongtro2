// // src/store/slices/propertySlice.ts
// import { StateCreator } from 'zustand';
// import { PropertyState, PropertyActions, Property } from '../types/store.types';
// import { propertyService } from '@/services/api/property.service';
// import { localStorageService } from '@/services/storage/localStorage.service';

// export interface PropertySlice extends PropertyState, PropertyActions {}

// const initialState: PropertyState = {
//   properties: [],
//   selectedProperty: null,
//   favorites: localStorageService.getFavorites() || [],
//   isLoading: false,
//   error: null,
//   pagination: {
//     page: 1,
//     limit: 12,
//     total: 0,
//   },
//   filters: {},
// };

// export const createPropertySlice: StateCreator<PropertySlice> = (set, get) => ({
//   ...initialState,

//   fetchProperties: async (filters) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const currentState = get();
//       const params = {
//         page: currentState.pagination.page,
//         limit: currentState.pagination.limit,
//         ...currentState.filters,
//         ...filters,
//       };
      
//       const response = await propertyService.getAll(params);
//       const { data, pagination } = response.data;
      
//       set({
//         properties: data,
//         pagination: {
//           page: pagination.page,
//           limit: pagination.limit,
//           total: pagination.total,
//         },
//         isLoading: false,
//       });
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể tải danh sách phòng';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//     }
//   },

//   fetchPropertyById: async (id: string) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = await propertyService.getById(id);
//       const property = response.data;
      
//       set({
//         selectedProperty: property,
//         isLoading: false,
//       });
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể tải thông tin phòng';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   createProperty: async (data) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = await propertyService.create(data);
//       const newProperty = response.data;
      
//       set((state) => ({
//         properties: [newProperty, ...state.properties],
//         isLoading: false,
//       }));
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể tạo phòng mới';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   updateProperty: async (id: string, data) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       const response = await propertyService.update(id, data);
//       const updatedProperty = response.data;
      
//       set((state) => ({
//         properties: state.properties.map((p) =>
//           p.id === id ? updatedProperty : p
//         ),
//         selectedProperty:
//           state.selectedProperty?.id === id
//             ? updatedProperty
//             : state.selectedProperty,
//         isLoading: false,
//       }));
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể cập nhật phòng';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   deleteProperty: async (id: string) => {
//     try {
//       set({ isLoading: true, error: null });
      
//       await propertyService.delete(id);
      
//       set((state) => ({
//         properties: state.properties.filter((p) => p.id !== id),
//         selectedProperty:
//           state.selectedProperty?.id === id ? null : state.selectedProperty,
//         isLoading: false,
//       }));
//     } catch (error: any) {
//       const errorMessage = error.response?.data?.message || 'Không thể xóa phòng';
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//       throw error;
//     }
//   },

//   toggleFavorite: (propertyId: string) => {
//     set((state) => {
//       const isFavorite = state.favorites.includes(propertyId);
//       const newFavorites = isFavorite
//         ? state.favorites.filter((id) => id !== propertyId)
//         : [...state.favorites, propertyId];
      
//       localStorageService.setFavorites(newFavorites);
      
//       return { favorites: newFavorites };
//     });
//   },

//   setFilters: (filters) => {
//     set((state) => ({
//       filters: { ...state.filters, ...filters },
//       pagination: { ...state.pagination, page: 1 },
//     }));
//   },

//   clearFilters: () => {
//     set({
//       filters: {},
//       pagination: { ...get().pagination, page: 1 },
//     });
//   },

//   setPage: (page: number) => {
//     set((state) => ({
//       pagination: { ...state.pagination, page },
//     }));
//   },
// });