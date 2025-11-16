"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Eye, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

export default function PropertiesManagement() {
  const [properties] = useState([
    {
      id: 1,
      name: "Phòng 201 - Trung Tâm Thành Phố",
      location: "Hà Nội",
      price: "3,500,000",
      views: 234,
      status: "active",
    },
    {
      id: 2,
      name: "Căn Hộ 1BR - Gần Trường Đại Học",
      location: "TP. Hồ Chí Minh",
      price: "5,200,000",
      views: 156,
      status: "active",
    },
    {
      id: 3,
      name: "Nhà Nguyên Căn - Khu Vực Yên Tĩnh",
      location: "Đà Nẵng",
      price: "8,900,000",
      views: 89,
      status: "inactive",
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Quản Lý Phòng</h1>
        <Button className="gap-2">
          <Plus size={20} />
          Đăng Phòng Mới
        </Button>
      </div>

      <div className="grid gap-4">
        {properties.map((property) => (
          <Card key={property.id}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-foreground">
                    {property.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {property.location}
                  </p>
                  <div className="flex items-center gap-6 mt-3">
                    <span className="text-lg font-bold text-primary">
                      {property.price}đ/tháng
                    </span>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Eye size={16} />
                      {property.views} lượt xem
                    </span>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        property.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {property.status === "active"
                        ? "Hoạt động"
                        : "Không hoạt động"}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Edit size={20} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive"
                  >
                    <Trash2 size={20} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
