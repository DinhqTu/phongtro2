export interface IBillingCycle {
  cycle: string;
  price: number;
}

export interface IFeature {
  featureId: string;
  name: string;
  enabled: boolean;
  limit?: number | null;
  unit?: string;
}

export interface IUsage {
  maxUsers: number | null;
  storageLimitGB: number | null;
  maxProjects: number | null;
  maxFileSizeMB: number | null;
}

export interface IPricingPlan {
  planId: string;
  planName: string;
  description: string;
  currency: string;
  billingCycles: IBillingCycle[];
  features: IFeature[];
  usage: IUsage;
  recommended: boolean;
  isPopular: boolean;
  note: string;
}

export const dbPricingPlans: IPricingPlan[] = [
  {
    planId: "FREE",
    planName: "Free",
    description: "Gói miễn phí cho người dùng mới làm quen.",
    currency: "VND",
    billingCycles: [
      {
        cycle: "monthly",
        price: 0,
      },
    ],
    features: [
      {
        featureId: "F1",
        name: "Dung lượng lưu trữ",
        enabled: true,
        limit: 1,
        unit: "GB",
      },
      {
        featureId: "F2",
        name: "Số user",
        enabled: true,
        limit: 1,
        unit: "user",
      },
      {
        featureId: "F3",
        name: "Chia sẻ file",
        enabled: true,
        limit: null,
      },
      {
        featureId: "F4",
        name: "OnlyOffice online",
        enabled: false,
      },
      {
        featureId: "F5",
        name: "Lịch sử phiên bản",
        enabled: false,
      },
    ],
    usage: {
      maxUsers: 1,
      storageLimitGB: 1,
      maxProjects: 3,
      maxFileSizeMB: 20,
    },
    recommended: false,
    isPopular: false,
    note: "Phù hợp cho người dùng cá nhân thử nghiệm.",
  },
  {
    planId: "STANDARD",
    planName: "Standard",
    description:
      "Gói tiêu chuẩn phù hợp nhóm nhỏ hoặc doanh nghiệp vừa bắt đầu.",
    currency: "VND",
    billingCycles: [
      { cycle: "monthly", price: 99000 },
      { cycle: "yearly", price: 990000 },
    ],
    features: [
      {
        featureId: "F1",
        name: "Dung lượng lưu trữ",
        enabled: true,
        limit: 20,
        unit: "GB",
      },
      {
        featureId: "F2",
        name: "Số user",
        enabled: true,
        limit: 5,
        unit: "users",
      },
      {
        featureId: "F3",
        name: "Chia sẻ file",
        enabled: true,
      },
      {
        featureId: "F4",
        name: "OnlyOffice online",
        enabled: true,
      },
      {
        featureId: "F5",
        name: "Lịch sử phiên bản",
        enabled: true,
        limit: 15,
        unit: "versions",
      },
    ],
    usage: {
      maxUsers: 5,
      storageLimitGB: 20,
      maxProjects: 20,
      maxFileSizeMB: 100,
    },
    recommended: true,
    isPopular: false,
    note: "Gói được khuyên dùng cho nhóm làm việc nhỏ.",
  },
  {
    planId: "PRO",
    planName: "Pro",
    description: "Gói chuyên nghiệp dành cho đội nhóm lớn và doanh nghiệp.",
    currency: "VND",
    billingCycles: [
      { cycle: "monthly", price: 199000 },
      { cycle: "yearly", price: 1990000 },
    ],
    features: [
      {
        featureId: "F1",
        name: "Dung lượng lưu trữ",
        enabled: true,
        limit: 200,
        unit: "GB",
      },
      {
        featureId: "F2",
        name: "Số user",
        enabled: true,
        limit: 50,
        unit: "users",
      },
      {
        featureId: "F3",
        name: "Chia sẻ file nâng cao",
        enabled: true,
      },
      {
        featureId: "F4",
        name: "OnlyOffice online",
        enabled: true,
      },
      {
        featureId: "F5",
        name: "Lịch sử phiên bản không giới hạn",
        enabled: true,
      },
      {
        featureId: "F6",
        name: "API Access",
        enabled: true,
      },
    ],
    usage: {
      maxUsers: 50,
      storageLimitGB: 200,
      maxProjects: 200,
      maxFileSizeMB: 500,
    },
    recommended: false,
    isPopular: true,
    note: "Gói phổ biến dành cho doanh nghiệp.",
  },
  {
    planId: "ENTERPRISE",
    planName: "Enterprise",
    description: "Giải pháp tuỳ chỉnh cho tập đoàn và tổ chức lớn.",
    currency: "VND",
    billingCycles: [
      { cycle: "monthly", price: 999000 },
      { cycle: "yearly", price: 9990000 },
    ],
    features: [
      {
        featureId: "F1",
        name: "Dung lượng lưu trữ",
        enabled: true,
        limit: null,
        unit: "unlimited",
      },
      {
        featureId: "F2",
        name: "Số user",
        enabled: true,
        limit: null,
        unit: "unlimited",
      },
      {
        featureId: "F3",
        name: "Quản lý dự án nâng cao",
        enabled: true,
      },
      {
        featureId: "F4",
        name: "OnlyOffice on-premise",
        enabled: true,
      },
      {
        featureId: "F5",
        name: "Hỗ trợ SLA 24/7",
        enabled: true,
      },
      {
        featureId: "F6",
        name: "Tích hợp hệ thống nội bộ",
        enabled: true,
      },
    ],
    usage: {
      maxUsers: null,
      storageLimitGB: null,
      maxProjects: null,
      maxFileSizeMB: null,
    },
    recommended: false,
    isPopular: false,
    note: "Liên hệ để nhận báo giá tuỳ chỉnh theo nhu cầu tổ chức.",
  },
];

