"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Eye, MessageSquare, TrendingUp } from "lucide-react";

export default function LandlordOverview() {
  const stats = [
    {
      label: "Phòng Đang Cho Thuê",
      value: "12",
      icon: Building2,
      color: "text-blue-500",
    },
    { label: "Lượt Xem", value: "1,248", icon: Eye, color: "text-green-500" },
    {
      label: "Tin Nhắn Chưa Đọc",
      value: "5",
      icon: MessageSquare,
      color: "text-orange-500",
    },
    {
      label: "Tỷ Lệ Chuyển Đổi",
      value: "12.5%",
      icon: TrendingUp,
      color: "text-purple-500",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Tổng Quan</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <Icon size={32} className={`${stat.color} opacity-50`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Hoạt Động Gần Đây</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  action: "Phòng 201 nhận 3 lượt xem mới",
                  time: "2 giờ trước",
                },
                { action: "Tin nhắn từ Nguyễn Văn A", time: "1 giờ trước" },
                { action: "Phòng 305 đã được đặt", time: "30 phút trước" },
                { action: "Cập nhật ảnh cho Phòng 102", time: "15 phút trước" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-start pb-4 border-b last:border-0"
                >
                  <p className="text-sm text-foreground">{item.action}</p>
                  <span className="text-xs text-muted-foreground">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Trạng Thái Phòng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm">Cho Thuê</span>
                <span className="text-sm font-bold text-green-500">8</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full w-2/3"></div>
              </div>

              <div className="flex justify-between mt-4">
                <span className="text-sm">Hết Phòng</span>
                <span className="text-sm font-bold text-gray-500">4</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-gray-400 h-2 rounded-full w-1/3"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
