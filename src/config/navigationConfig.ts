// // src/config/navigationConfig.ts
// import { ROUTES } from "@/routes/routes.constants";
// import {
//   AlertTriangle,
//   BarChart3,
//   Building2,
//   CreditCard,
//   FileCheck,
//   FileText,
//   FolderTree,
//   Heart,
//   LayoutDashboard,
//   LucideIcon,
//   MessageSquare,
//   Receipt,
//   Settings,
//   UserCircle,
//   Users,
// } from "lucide-react";

// export interface NavigationItem {
//   title: string;
//   href: string;
//   icon: LucideIcon;
//   badge?: string | number;
//   children?: NavigationItem[];
// }

// // Landlord Navigation
// export const LANDLORD_NAVIGATION: NavigationItem[] = [
//   {
//     title: "Tổng quan",
//     href: ROUTES.LANDLORD.DASHBOARD,
//     icon: LayoutDashboard,
//   },
//   {
//     title: "Quản lý phòng",
//     href: ROUTES.LANDLORD.PROPERTIES,
//     icon: Building2,
//   },
//   {
//     title: "Hợp đồng",
//     href: ROUTES.LANDLORD.CONTRACTS,
//     icon: FileText,
//   },
//   {
//     title: "Hóa đơn",
//     href: ROUTES.LANDLORD.INVOICES,
//     icon: Receipt,
//   },
//   {
//     title: "Người thuê",
//     href: ROUTES.LANDLORD.TENANTS,
//     icon: Users,
//   },
//   {
//     title: "Thống kê",
//     href: ROUTES.LANDLORD.STATISTICS,
//     icon: BarChart3,
//   },
//   {
//     title: "Tin nhắn",
//     href: ROUTES.LANDLORD.MESSAGES,
//     icon: MessageSquare,
//   },
//   {
//     title: "Cài đặt",
//     href: ROUTES.LANDLORD.SETTINGS,
//     icon: Settings,
//   },
// ];

// // Tenant Navigation
// export const TENANT_NAVIGATION: NavigationItem[] = [
//   {
//     title: "Tổng quan",
//     href: ROUTES.TENANT.DASHBOARD,
//     icon: LayoutDashboard,
//   },
//   {
//     title: "Tìm phòng",
//     href: ROUTES.PROPERTIES,
//     icon: Building2,
//   },
//   {
//     title: "Hợp đồng của tôi",
//     href: ROUTES.TENANT.CONTRACT,
//     icon: FileText,
//   },
//   {
//     title: "Hóa đơn",
//     href: ROUTES.TENANT.INVOICES,
//     icon: Receipt,
//   },
//   {
//     title: "Lịch sử thanh toán",
//     href: ROUTES.TENANT.PAYMENT_HISTORY,
//     icon: CreditCard,
//   },
//   {
//     title: "Yêu thích",
//     href: ROUTES.TENANT.FAVORITES,
//     icon: Heart,
//   },
//   {
//     title: "Tin nhắn",
//     href: ROUTES.TENANT.MESSAGES,
//     icon: MessageSquare,
//   },
//   {
//     title: "Hồ sơ",
//     href: ROUTES.TENANT.PROFILE,
//     icon: UserCircle,
//   },
// ];

// // Admin Navigation
// export const ADMIN_NAVIGATION: NavigationItem[] = [
//   {
//     title: "Tổng quan",
//     href: ROUTES.ADMIN.DASHBOARD,
//     icon: LayoutDashboard,
//   },
//   {
//     title: "Quản lý người dùng",
//     href: ROUTES.ADMIN.USERS,
//     icon: Users,
//   },
//   {
//     title: "Duyệt bài đăng",
//     href: ROUTES.ADMIN.PROPERTIES,
//     icon: FileCheck,
//   },
//   {
//     title: "Báo cáo vi phạm",
//     href: ROUTES.ADMIN.REPORTS,
//     icon: AlertTriangle,
//   },
//   {
//     title: "Danh mục",
//     href: ROUTES.ADMIN.CATEGORIES,
//     icon: FolderTree,
//   },
//   {
//     title: "Thống kê hệ thống",
//     href: ROUTES.ADMIN.STATISTICS,
//     icon: BarChart3,
//   },
// ];

// // Get navigation items based on user role
// export function getNavigationByRole(
//   role: "admin" | "landlord" | "tenant"
// ): NavigationItem[] {
//   switch (role) {
//     case "admin":
//       return ADMIN_NAVIGATION;
//     case "landlord":
//       return LANDLORD_NAVIGATION;
//     case "tenant":
//       return TENANT_NAVIGATION;
//     default:
//       return [];
//   }
// }
