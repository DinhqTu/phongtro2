// REVIEWS
export interface IReview {
  id: string;
  type: string;
  rating: number;
  comment: string;
  created_at: string;
  unit?: { code: string; property: { name: string } };
  landlord?: { display_name: string };
  tenant: { full_name: string };
}

export const dbReviews: IReview[] = [
  {
    id: "rv1",
    type: "unit",
    rating: 5,
    comment: "Căn hộ rất đẹp, view tuyệt vời. Chủ nhà nhiệt tình, hỗ trợ tốt.",
    created_at: "2024-08-15T10:30:00Z",
    unit: { code: "A-102", property: { name: "Chung cư Golden Star" } },
    tenant: { full_name: "Trần Minh Anh" },
  },
  {
    id: "rv2",
    type: "landlord",
    rating: 5,
    comment:
      "Chủ nhà rất tốt, nhiệt tình giải quyết mọi vấn đề phát sinh nhanh chóng.",
    created_at: "2024-08-15T10:35:00Z",
    landlord: { display_name: "Nguyễn Văn Hùng" },
    tenant: { full_name: "Trần Minh Anh" },
  },
];
