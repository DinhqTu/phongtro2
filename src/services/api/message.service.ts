// // src/services/api/message.service.ts
// import axios, { ApiResponse, PaginatedResponse } from './axios.config';
// import { Message, Conversation } from '@/store/types/store.types';

// export interface SendMessageRequest {
//   receiverId: string;
//   content: string;
//   propertyId?: string;
// }

// export interface MessageFilters {
//   conversationId?: string;
//   senderId?: string;
//   receiverId?: string;
//   propertyId?: string;
//   read?: boolean;
//   page?: number;
//   limit?: number;
// }

// class MessageService {
//   private readonly BASE_PATH = '/messages';

//   /**
//    * Get all conversations
//    */
//   async getConversations() {
//     return axios.get<ApiResponse<Conversation[]>>(
//       `${this.BASE_PATH}/conversations`
//     );
//   }

//   /**
//    * Get conversation by ID
//    */
//   async getConversationById(conversationId: string) {
//     return axios.get<ApiResponse<Conversation>>(
//       `${this.BASE_PATH}/conversations/${conversationId}`
//     );
//   }

//   /**
//    * Get messages in a conversation
//    */
//   async getMessages(conversationId: string, page?: number, limit?: number) {
//     return axios.get<ApiResponse<PaginatedResponse<Message>>>(
//       `${this.BASE_PATH}/conversations/${conversationId}/messages`,
//       {
//         params: { page, limit },
//       }
//     );
//   }

//   /**
//    * Send message
//    */
//   async sendMessage(data: SendMessageRequest) {
//     return axios.post<ApiResponse<Message>>(this.BASE_PATH, data);
//   }

//   /**
//    * Mark messages as read
//    */
//   async markAsRead(conversationId: string) {
//     return axios.patch<ApiResponse<void>>(
//       `${this.BASE_PATH}/conversations/${conversationId}/read`
//     );
//   }

//   /**
//    * Mark message as read
//    */
//   async markMessageAsRead(messageId: string) {
//     return axios.patch<ApiResponse<Message>>(
//       `${this.BASE_PATH}/${messageId}/read`
//     );
//   }

//   /**
//    * Delete message
//    */
//   async deleteMessage(messageId: string) {
//     return axios.delete<ApiResponse<void>>(`${this.BASE_PATH}/${messageId}`);
//   }

//   /**
//    * Delete conversation
//    */
//   async deleteConversation(conversationId: string) {
//     return axios.delete<ApiResponse<void>>(
//       `${this.BASE_PATH}/conversations/${conversationId}`
//     );
//   }

//   /**
//    * Get unread count
//    */
//   async getUnreadCount() {
//     return axios.get<ApiResponse<{ count: number }>>(
//       `${this.BASE_PATH}/unread-count`
//     );
//   }

//   /**
//    * Search messages
//    */
//   async search(query: string, conversationId?: string) {
//     return axios.get<ApiResponse<Message[]>>(`${this.BASE_PATH}/search`, {
//       params: { q: query, conversationId },
//     });
//   }

//   /**
//    * Get messages by property
//    */
//   async getByProperty(propertyId: string) {
//     return axios.get<ApiResponse<Message[]>>(
//       `${this.BASE_PATH}/property/${propertyId}`
//     );
//   }

//   /**
//    * Block user
//    */
//   async blockUser(userId: string) {
//     return axios.post<ApiResponse<void>>(`${this.BASE_PATH}/block/${userId}`);
//   }

//   /**
//    * Unblock user
//    */
//   async unblockUser(userId: string) {
//     return axios.delete<ApiResponse<void>>(
//       `${this.BASE_PATH}/block/${userId}`
//     );
//   }

//   /**
//    * Get blocked users
//    */
//   async getBlockedUsers() {
//     return axios.get<ApiResponse<string[]>>(`${this.BASE_PATH}/blocked`);
//   }
// }

// export const messageService = new MessageService();