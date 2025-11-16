// import { SiteIcons } from "@/src/components/site/site-icons";
// import Link from "next/link";
import React from "react";
// import { buttonVariants } from "@/src/components/ui/button";
// import { cn } from "@/src/lib/utils";
import { cn } from "@/lib/utils";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "../ui/button";

/**
 * Props cho component SiteAnnouncement
 * @typedef {Object} SiteAnnouncementProps
 * @property {LucideIcon} icon - Biểu tượng tùy chỉnh từ LucideIcon
 * @property {string} href - Đường dẫn URL của liên kết
 * @property {string} content - Nội dung hiển thị trong thẻ span
 */
interface SiteAnnouncementProps {
  icon?: LucideIcon; // Đánh dấu là tùy chọn
  href: string;
  content: string;
}

/**
 * Hiển thị một thông báo liên kết có thể tùy chỉnh với biểu tượng và mũi tên
 *
 * @param {SiteAnnouncementProps} props - Các props của component
 * @param {LucideIcon} [props.icon] - Biểu tượng tùy chỉnh (mặc định dùng SiteIcons.syncbim2 nếu không cung cấp)
 * @param {string} props.href - Đường dẫn mà liên kết trỏ tới
 * @param {string} props.content - Văn bản hiển thị trong liên kết
 * @returns {JSX.Element} Component thông báo liên kết đã được render
 *
 * @example
 * // Sử dụng với nội dung tùy chỉnh và icon mặc định
 * <SiteAnnouncement href="/docs/new-feature" content="Khám phá tính năng mới" />
 *
 * @example
 * // Sử dụng với icon tùy chỉnh
 * import { Info } from "lucide-react";
 * <SiteAnnouncement icon={Info} href="/docs/info" content="Xem thông tin" />
 */
export function SiteAnnouncement({
  icon: IconComponent, // Đổi tên để tránh xung đột với từ khóa
  href,
  content,
}: SiteAnnouncementProps): React.JSX.Element {
  return (
    <Link
      to={href} // Đường dẫn tùy chỉnh
      className={cn(
        buttonVariants({ variant: "link" }),
        "group mb-2 inline-flex items-center gap-2 px-0.5 text-sm font-medium"
      )}
    >
      {/* Biểu tượng: dùng icon tùy chỉnh nếu có, ngược lại dùng mặc định */}
      {IconComponent ? (
        <IconComponent className="size-5" />
      ) : (
        // <SiteIcons.syncbim2 className="size-5" />
        <div>site announcement</div>
      )}
      {/* Nội dung văn bản tùy chỉnh */}
      <span className="underline-offset-4 group-hover:underline">
        {content}
      </span>
      {/* Mũi tên chỉ sang phải */}
      <ArrowRight className="ml-1 size-4" />
    </Link>
  );
}
