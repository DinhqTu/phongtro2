// schemas/listing.ts
import { z } from "zod";

export const ListingCreateSchema = z.object({
  unit_id: z.string().min(1, "Vui lòng chọn phòng/căn hộ"),
  title: z.string().min(10, "Tiêu đề phải có ít nhất 10 ký tự"),
  description: z.string().optional(),
  listed_price: z.number().min(0, "Giá phải lớn hơn 0"),
  is_public: z.boolean().default(false),
});

export type ListingCreate = z.infer<typeof ListingCreateSchema>;
