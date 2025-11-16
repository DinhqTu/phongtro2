// // src/store/slices/uiSlice.ts
// import { StateCreator } from 'zustand';
// import { UIState, UIActions, Notification } from '../types/store.types';

// export interface UISlice extends UIState, UIActions {}

// const initialState: UIState = {
//   isSidebarOpen: true,
//   theme: 'light',
//   notifications: [],
//   isLoading: false,
// };

// export const createUISlice: StateCreator<UISlice> = (set, get) => ({
//   ...initialState,

//   toggleSidebar: () => {
//     set((state) => ({ isSidebarOpen: !state.isSidebarOpen }));
//   },

//   setSidebarOpen: (open: boolean) => {
//     set({ isSidebarOpen: open });
//   },

//   setTheme: (theme: 'light' | 'dark') => {
//     set({ theme });
    
//     // Apply theme to document
//     if (theme === 'dark') {
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }
    
//     // Save to localStorage
//     localStorage.setItem('theme', theme);
//   },

//   addNotification: (notification) => {
//     const newNotification: Notification = {
//       ...notification,
//       id: `notif_${Date.now()}_${Math.random()}`,
//       read: false,
//       createdAt: new Date().toISOString(),
//     };
    
//     set((state) => ({
//       notifications: [newNotification, ...state.notifications],
//     }));
    
//     // Auto remove after 5 seconds for success notifications
//     if (notification.type === 'success') {
//       setTimeout(() => {
//         set((state) => ({
//           notifications: state.notifications.filter(
//             (n) => n.id !== newNotification.id
//           ),
//         }));
//       }, 5000);
//     }
//   },

//   markNotificationAsRead: (id: string) => {
//     set((state) => ({
//       notifications: state.notifications.map((notif) =>
//         notif.id === id ? { ...notif, read: true } : notif
//       ),
//     }));
//   },

//   clearNotifications: () => {
//     set({ notifications: [] });
//   },

//   setLoading: (loading: boolean) => {
//     set({ isLoading: loading });
//   },
// });