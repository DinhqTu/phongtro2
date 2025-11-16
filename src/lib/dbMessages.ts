export interface IChatMessage {
  id: string;
  content: string;
  created_at: string;
  sender: { id: string; name: string };
  receiver: { id: string; name: string };
}
export const dbMessages: IChatMessage[] = [
  {
    id: "msg1",
    content: "Chào anh, em muốn hỏi về việc gia hạn hợp đồng ạ",
    created_at: "2024-11-10T09:15:00Z",
    sender: {
      id: "c3d4e5f6-a7b8-9012-cdef-123456789012",
      name: "Trần Minh Anh",
    },
    receiver: {
      id: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
      name: "Nguyễn Văn Hùng",
    },
  },
  {
    id: "msg2",
    content:
      "Chào em, anh sẽ liên hệ với em vào tháng sau để thảo luận chi tiết nhé",
    created_at: "2024-11-10T10:30:00Z",
    sender: {
      id: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
      name: "Nguyễn Văn Hùng",
    },
    receiver: {
      id: "c3d4e5f6-a7b8-9012-cdef-123456789012",
      name: "Trần Minh Anh",
    },
  },
];
