
// import type { StateCreator } from "zustand";
// import type { ChatActions, ChatState } from "../types/store.types";

// export interface ChatSlice extends ChatState, ChatActions {}

// const initialState: ChatState = {
//   conversations: [],
//   messages: {},
//   activeConversation: null,
//   isLoading: false,
//   error: null,
// };

// export const createChatSlice: StateCreator<ChatSlice> = (set, get) => ({
//   ...initialState,

//   fetchConversations: async () => {
//     try {
//       set({ isLoading: true, error: null });

//       const response = await messageService.getConversations();
//       const conversations = response.data;

//       set({
//         conversations,
//         isLoading: false,
//       });
//     } catch (error: any) {
//       const errorMessage =
//         error.response?.data?.message ||
//         "Không thể tải danh sách cuộc trò chuyện";
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//     }
//   },

//   fetchMessages: async (conversationId: string) => {
//     try {
//       set({ isLoading: true, error: null });

//       const response = await messageService.getMessages(conversationId);
//       const messages = response.data;

//       set((state) => ({
//         messages: {
//           ...state.messages,
//           [conversationId]: messages,
//         },
//         isLoading: false,
//       }));
//     } catch (error: any) {
//       const errorMessage =
//         error.response?.data?.message || "Không thể tải tin nhắn";
//       set({
//         error: errorMessage,
//         isLoading: false,
//       });
//     }
//   },

//   sendMessage: async (
//     receiverId: string,
//     content: string,
//     propertyId?: string
//   ) => {
//     try {
//       const response = await messageService.sendMessage({
//         receiverId,
//         content,
//         propertyId,
//       });

//       const newMessage = response.data;
//       const conversationId = receiverId; // Hoặc logic khác để xác định conversation

//       set((state) => ({
//         messages: {
//           ...state.messages,
//           [conversationId]: [
//             ...(state.messages[conversationId] || []),
//             newMessage,
//           ],
//         },
//       }));

//       // Cập nhật conversation list
//       await get().fetchConversations();
//     } catch (error: any) {
//       const errorMessage =
//         error.response?.data?.message || "Không thể gửi tin nhắn";
//       set({ error: errorMessage });
//       throw error;
//     }
//   },

//   markAsRead: async (conversationId: string) => {
//     try {
//       await messageService.markAsRead(conversationId);

//       set((state) => ({
//         conversations: state.conversations.map((conv) =>
//           conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
//         ),
//       }));
//     } catch (error: any) {
//       console.error("Không thể đánh dấu đã đọc:", error);
//     }
//   },

//   setActiveConversation: (conversationId: string | null) => {
//     set({ activeConversation: conversationId });

//     if (conversationId) {
//       get().fetchMessages(conversationId);
//       get().markAsRead(conversationId);
//     }
//   },
// });
