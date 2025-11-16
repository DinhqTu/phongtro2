"use client";

import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, Heart, MapPin, Square } from "lucide-react";
import { useState } from "react";

interface RelatedListingsProps {
  propertyType: string;
}

export default function RelatedListings({
  propertyType,
}: RelatedListingsProps) {
  const [favorites, setFavorites] = useState<string[]>([]);

  const relatedListings = [
    {
      id: "7",
      title: "Phòng trọ 28m² gần Bưu Điện",
      price: "3,200,000",
      location: "Quận 5, TP. Hồ Chí Minh",
      area: "28",
      image: "/images/room/room-rental-modern.jpg",
    },
    {
      id: "8",
      title: "Phòng trọ 32m² có máy lạnh",
      price: "3,800,000",
      location: "Quận 3, TP. Hồ Chí Minh",
      area: "32",
      image: "/images/room/room-rental-modern.jpg",
    },
    {
      id: "9",
      title: "Phòng trọ 35m² gần trường đại học",
      price: "4,200,000",
      location: "Quận 5, TP. Hồ Chí Minh",
      area: "35",
      image: "/images/room/room-rental-modern.jpg",
    },
  ];

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };
  console.log(propertyType);

  return (
    <div>
      <h3 className="text-lg font-bold mb-4">Tin Liên Quan</h3>
      <div className="space-y-4">
        {relatedListings.map((listing) => (
          <Card
            key={listing.id}
            className="overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="relative">
              <img
                src={listing.image || "/placeholder.svg"}
                alt={listing.title}
                className="w-full h-32 object-cover rounded-t-lg"
              />
              <button
                onClick={() => toggleFavorite(listing.id)}
                className="absolute top-2 left-2 p-2 bg-white rounded-full shadow hover:shadow-md transition-shadow"
                aria-label="Add to favorites"
              >
                <Heart
                  className={`w-4 h-4 ${
                    favorites.includes(listing.id)
                      ? "fill-destructive text-destructive"
                      : "text-gray-400"
                  }`}
                />
              </button>
            </div>
            <CardContent className="p-3">
              <h4 className="font-semibold text-sm line-clamp-2 mb-2">
                {listing.title}
              </h4>
              <div className="space-y-1 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span className="line-clamp-1">{listing.location}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="flex items-center gap-1 text-primary font-bold">
                    <DollarSign className="w-3 h-3" />
                    {listing.price}đ
                  </div>
                  <div className="flex items-center gap-1">
                    <Square className="w-3 h-3" />
                    {listing.area}m²
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
