import type {
  ILandlordProfile,
  IRole,
  ITenantProfile,
} from "@/store/types/common";

export interface IUser {
  id: string;
  email: string;
  phone: string;
  is_active: boolean;
  is_locked: boolean;
  twofa_enabled: boolean;
  created_at: string;
  updated_at: string;
  roles: IRole[];
  landlord_profile?: ILandlordProfile;
  tenant_profile?: ITenantProfile;
}
export const dbUsers = [
  {
    id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    email: "admin@moars.vn",
    phone: "+84901234567",
    is_active: true,
    is_locked: false,
    twofa_enabled: true,
    created_at: "2024-01-15T08:00:00Z",
    updated_at: "2024-11-10T10:30:00Z",
    roles: [{ id: "r1", code: "ADMIN", name: "Quản trị viên" }],
  },
  {
    id: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
    email: "landlord.nguyen@gmail.com",
    phone: "+84912345678",
    is_active: true,
    is_locked: false,
    twofa_enabled: false,
    created_at: "2024-02-20T09:15:00Z",
    updated_at: "2024-11-11T14:20:00Z",
    roles: [{ id: "r2", code: "LANDLORD", name: "Chủ nhà" }],
    landlord_profile: {
      display_name: "Nguyễn Văn Hùng",
      verified: true,
      kyc_status: "approved",
    },
  },
  {
    id: "c3d4e5f6-a7b8-9012-cdef-123456789012",
    email: "tenant.tran@gmail.com",
    phone: "+84923456789",
    is_active: true,
    is_locked: false,
    twofa_enabled: false,
    created_at: "2024-03-10T10:30:00Z",
    updated_at: "2024-11-12T08:45:00Z",
    roles: [{ id: "r3", code: "TENANT", name: "Người thuê" }],
    tenant_profile: {
      full_name: "Trần Minh Anh",
      dob: "1995-06-15",
      id_number: "079095012345",
      verified: true,
    },
  },
  {
    id: "d4e5f6a7-b8c9-0123-def1-234567890123",
    email: "landlord.le@gmail.com",
    phone: "+84934567890",
    is_active: true,
    is_locked: false,
    twofa_enabled: true,
    created_at: "2024-03-25T11:00:00Z",
    updated_at: "2024-11-11T16:00:00Z",
    roles: [{ id: "r2", code: "LANDLORD", name: "Chủ nhà" }],
    landlord_profile: {
      display_name: "Lê Thị Mai",
      verified: true,
      kyc_status: "approved",
    },
  },
  {
    id: "e5f6a7b8-c9d0-1234-ef12-345678901234",
    email: "tenant.pham@gmail.com",
    phone: "+84945678901",
    is_active: true,
    is_locked: false,
    twofa_enabled: false,
    created_at: "2024-04-05T13:20:00Z",
    updated_at: "2024-11-10T09:15:00Z",
    roles: [{ id: "r3", code: "TENANT", name: "Người thuê" }],
    tenant_profile: {
      full_name: "Phạm Quốc Bảo",
      dob: "1998-03-22",
      id_number: "079098023456",
      verified: true,
    },
  },
];
