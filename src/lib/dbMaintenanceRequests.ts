import type { ITenantRef } from "@/store/types/common";

// MAINTENANCE REQUEST
export interface IMaintenanceRequest {
  id: string;
  category: string;
  description: string;
  status: string;
  created_at: string;
  due_at: string;
  unit: {
    code: string;
    property: { name: string };
  };
  tenant: ITenantRef;
  landlord: { display_name: string; phone: string };
}
export const dbMaintenanceRequests = [
  {
    id: "mr1",
    category: "Điện nước",
    description: "Bồn cầu bị rò nước, cần sửa chữa gấp",
    status: "in_progress",
    created_at: "2024-11-08T09:30:00Z",
    due_at: "2024-11-12T17:00:00Z",
    unit: { code: "A-102", property: { name: "Chung cư Golden Star" } },
    tenant: { full_name: "Trần Minh Anh", phone: "+84923456789" },
    landlord: { display_name: "Nguyễn Văn Hùng", phone: "+84912345678" },
  },
  {
    id: "mr2",
    category: "Điện",
    description: "Đèn phòng khách bị hỏng",
    status: "open",
    created_at: "2024-11-10T16:45:00Z",
    due_at: "2024-11-15T17:00:00Z",
    unit: { code: "P-01", property: { name: "Nhà trọ An Phú" } },
    tenant: { full_name: "Phạm Quốc Bảo", phone: "+84945678901" },
    landlord: { display_name: "Lê Thị Mai", phone: "+84934567890" },
  },
];
