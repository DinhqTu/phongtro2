"use client";

import PropertyAmenities from "@/components/properties/PropertyAmenities";
import PropertyContact from "@/components/properties/PropertyContact";
import PropertyGallery from "@/components/properties/PropertyGallery";
import PropertyInfo from "@/components/properties/PropertyInfo";
import RelatedListings from "@/components/properties/RelatedListings";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Share2 } from "lucide-react";
import { useState } from "react";

export default function PropertyDetailPage() {
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock property data - in real app, fetch from API based on params.id
  const property = {
    id: "001",
    title: "Phòng trọ 30m² gần Đại học Kinh Tế - Có Máy Lạnh, Riêng Tư, Tự Do",
    price: "3,500,000",
    pricePerMonth: "3,500,000",
    location: "Quận 5, TP. Hồ Chí Minh",
    address: "Số 123 Nguyễn Đình Chiểu, Phường 4, Quận 3, TP. Hồ Chí Minh",
    area: "30",
    type: "room",
    postedDate: "2024-11-08",
    views: "1,234",
    description: `Phòng trọ sạch sẽ, thoáng mát, rộng rãi với diện tích 30m². Phòng được trang bị đầy đủ tiện nghi, an toàn và thích hợp cho sinh viên hoặc nhân viên văn phòng.
    
    Ưu điểm:
    - Vị trí gần Đại học Kinh Tế, Đại học Mở
    - Gần trạm xe buýt, cách Bến Thành 5km
    - Phòng thoáng sáng, không chung chủ
    - Chủ nhà thân thiện, linh hoạt về giờ giấc
    - Hẻm yên tĩnh, không ồn ào
    
    Tiện nghi:
    - Máy lạnh
    - Tủ lạnh
    - Giường đôi
    - Bàn làm việc
    - Có bếp nấu ăn
    - Nhà vệ sinh riêng
    - Nước nóng
    - WiFi miễn phí`,
    images: [
      "/images/room/room-rental-modern.jpg",
      "/images/room/room-rental-modern.jpg",
      "/images/room/room-rental-modern.jpg",
      "/images/room/room-rental-modern.jpg",
    ],
    amenities: [
      { name: "Máy Lạnh", icon: "❄️", slug: "may-lanh" },
      { name: "Không Chung Chủ", icon: "🔐", slug: "khong-chung-chu" },
      { name: "Giờ Giấc Tự Do", icon: "🕐", slug: "gio-giac-tu-do" },
      { name: "Bảo Vệ 24/24", icon: "👮", slug: "bao-ve-24-24" },
      { name: "Có Bếp", icon: "🍳", slug: "co-bep" },
      { name: "Thang Máy", icon: "🛗", slug: "thang-may" },
      { name: "Có Gác", icon: "🏠", slug: "co-gac" },
      { name: "WiFi Miễn Phí", icon: "📶", slug: "wifi-mien-phi" },
      { name: "Nước Nóng", icon: "🚿", slug: "nuoc-nong" },
      { name: "Giặt Tự Động", icon: "🧺", slug: "giat-tu-dong" },
      { name: "Để Xe", icon: "🅿️", slug: "de-xe" },
      { name: "Gần Chợ", icon: "🛒", slug: "gan-cho" },
    ],
    landlord: {
      name: "Anh Minh",
      phone: "0909 123 456",
      email: "minh.landlord@email.com",
      verified: true,
      responseRate: "95%",
      responseTime: "< 1 giờ",
    },
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* <Header /> */}

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Header section */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location}</span>
                  </div>
                  <span>•</span>
                  <span>
                    Đăng ngày:{" "}
                    {new Date(property.postedDate).toLocaleDateString("vi-VN")}
                  </span>
                  <span>•</span>
                  <span>Lượt xem: {property.views}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={isFavorite ? "bg-red-50 border-red-200" : ""}
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isFavorite ? "fill-red-500 text-red-500" : ""
                    }`}
                  />
                </Button>
                <Button variant="outline" size="icon">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Price display */}
            <div className="bg-primary text-primary-foreground p-4 rounded-lg mb-6">
              <div className="text-sm font-semibold opacity-90">
                Giá cho thuê
              </div>
              <div className="text-4xl font-bold">
                {property.price}đ{" "}
                <span className="text-xl opacity-90">/ tháng</span>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Left column - gallery and details */}
            <div className="lg:col-span-2">
              <PropertyGallery images={property.images} />

              <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4">Chi tiết bài đăng</h2>
                <PropertyInfo property={property} />
              </div>

              <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4">Mô Tả Chi Tiết</h2>
                <div className="bg-card p-6 rounded-lg border">
                  <p className="whitespace-pre-line text-foreground leading-relaxed">
                    {property.description}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4">
                  Tiện Nghi & Đặc Điểm
                </h2>
                <PropertyAmenities amenities={property.amenities} />
              </div>
            </div>

            {/* Right column - contact and info */}
            <div>
              <PropertyContact property={property} />
              <RelatedListings propertyType={property.type} />
            </div>
          </div>
        </div>
      </main>

      {/* <Footer /> */}
    </div>
  );
}
