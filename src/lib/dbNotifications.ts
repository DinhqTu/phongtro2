// Định nghĩa từng loại payload theo topic
interface PaymentDueData {
  invoice_id: string;
  amount: number;
  due_date: string;
}

interface AppointmentData {
  appointment_id: string;
  time: string;
}

interface PaymentSuccessData {
  payment_id: string;
  amount: number;
}

// Union theo `topic`
type NotificationDataByTopic =
  | { topic: "payment_due"; data: PaymentDueData }
  | { topic: "appointment"; data: AppointmentData }
  | { topic: "payment_success"; data: PaymentSuccessData };

// Notification type chính
type INotification = {
  id: string;
  is_read: boolean;
  created_at: string;
  title: string;
  message: string;
} & NotificationDataByTopic;

export const dbNotifications: INotification[] = [
  {
    id: "nt1",
    topic: "payment_due",
    is_read: false,
    created_at: "2024-10-30T08:00:00Z",
    title: "Hóa đơn tháng 11 đã phát hành",
    message:
      "Hóa đơn tháng 11/2024 đã được phát hành. Tổng số tiền: 7.800.000đ. Hạn thanh toán: 05/11/2024",
    data: { invoice_id: "iv1", amount: 7800000, due_date: "2024-11-05" },
  },
  {
    id: "nt2",
    topic: "appointment",
    is_read: false,
    created_at: "2024-11-11T15:20:00Z",
    title: "Lịch xem nhà mới",
    message: "Phạm Quốc Bảo muốn xem căn C-301 vào 13/11/2024 lúc 10:00",
    data: { appointment_id: "ap2", time: "2024-11-13T10:00:00Z" },
  },
  {
    id: "nt3",
    topic: "payment_success",
    is_read: true,
    created_at: "2024-10-03T14:57:05Z",
    title: "Thanh toán thành công",
    message:
      "Bạn đã thanh toán thành công hóa đơn tháng 10/2024. Số tiền: 7.650.000đ",
    data: { payment_id: "py1", amount: 7650000 },
  },
];
