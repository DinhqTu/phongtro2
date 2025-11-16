// AdminLayout.tsx
"use client";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Building,
  Building2,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  Users,
} from "lucide-react";
import { Link, Outlet } from "react-router-dom";

// Menu items danh mục
const categoryItems = [
  { title: "Tài khoản", url: "./tai-khoan", icon: Home },
  { title: "Bài đăng", url: "./bai-dang", icon: Building2 },
  { title: "Lịch hẹn", url: "./lich-hen", icon: Building2 },
  { title: "Hợp đồng", url: "./hop-dong", icon: Building },
  {
    title: "Lịch sử thanh toán",
    url: "./lich-su-thanh-toan",
    icon: Building,
  },
  { title: "Bảng giá dịch vụ", url: "./bang-gia-dich-vu", icon: Users },
  {
    id: "messages",
    title: "Tin Nhắn",
    icon: MessageSquare,
    url: "messages",
  },
];
export default function AdminLayout() {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full">
        <Sidebar collapsible="icon" className="z-[11]">
          {/* Header */}
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to={""}>
                    <Building />
                    <span>Phòng Trọ</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            {/* Chung */}
            <SidebarGroup>
              <SidebarGroupLabel>Danh Mục</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {categoryItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <Link to={item.url}>
                          <item.icon />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarSeparator />
          </SidebarContent>

          {/* Footer */}
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <button className="text-destructive hover:text-destructive">
                    <LogOut />
                    <span>Đăng Xuất</span>
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header with Sidebar Trigger */}
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-14 items-center gap-4 px-4">
              <SidebarTrigger>
                <Menu className="h-5 w-5" />
              </SidebarTrigger>
              <div className="flex-1" />
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  Đăng Nhập
                </Button>
                <Button size="sm">Đăng Ký</Button>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-4">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
