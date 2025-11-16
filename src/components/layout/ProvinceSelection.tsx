"use client";

import { useState } from "react";

export default function ProvinceSelection() {
  const [selectedProvince, setSelectedProvince] = useState("all");

  const provinces = [
    { value: "all", label: "Tất Cả Tỉnh Thành", count: 1250 },
    { value: "ho-chi-minh", label: "TP. Hồ Chí Minh", count: 450 },
    { value: "hanoi", label: "Hà Nội", count: 380 },
    { value: "da-nang", label: "Đà Nẵng", count: 120 },
    { value: "can-tho", label: "Cần Thơ", count: 85 },
    { value: "hai-phong", label: "Hải Phòng", count: 75 },
  ];

  return (
    <div className="mb-8">
      <h3 className="text-2xl font-bold mb-4">Chọn Tỉnh Thành</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {provinces.map((province) => (
          <button
            key={province.value}
            onClick={() => setSelectedProvince(province.value)}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedProvince === province.value
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            }`}
          >
            <div className="font-semibold text-sm">{province.label}</div>
            <div className="text-xs text-muted-foreground mt-1">
              {province.count} bất động sản
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
