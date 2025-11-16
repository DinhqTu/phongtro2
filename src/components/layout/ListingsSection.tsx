"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { dbCategory } from "@/lib/dbCategory";
import { dbListings } from "@/lib/dbListings";
import {
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Heart,
  MapPin,
  Square,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import ProvinceSelection from "./ProvinceSelection";

const ITEMS_PER_PAGE = 15;

export default function ListingsSection() {
  const nav = dbCategory;
  const dataListings = dbListings;
  const [favorites, setFavorites] = useState<string[]>([]);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Get current page from URL params, default to 1
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  // Pagination logic
  const getPaginatedData = (data: typeof dataListings) => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return {
      items: data.slice(startIndex, endIndex),
      totalPages: Math.ceil(data.length / ITEMS_PER_PAGE),
      totalItems: data.length,
    };
  };

  const handlePageChange = (page: number) => {
    setSearchParams({ page: page.toString() });
    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPagination = (totalPages: number, totalItems: number) => {
    if (totalPages <= 1) return null;

    const pages = [];
    const showPages = 5; // Number of page buttons to show

    let startPage = Math.max(1, currentPage - Math.floor(showPages / 2));
    const endPage = Math.min(totalPages, startPage + showPages - 1);

    if (endPage - startPage < showPages - 1) {
      startPage = Math.max(1, endPage - showPages + 1);
    }

    // Previous button
    const prevButton = (
      <Button
        key="prev"
        variant="outline"
        size="sm"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="gap-1"
      >
        <ChevronLeft className="w-4 h-4" />
        Trước
      </Button>
    );

    // First page
    if (startPage > 1) {
      pages.push(
        <Button
          key={1}
          variant={currentPage === 1 ? "default" : "outline"}
          size="sm"
          onClick={() => handlePageChange(1)}
        >
          1
        </Button>
      );
      if (startPage > 2) {
        pages.push(
          <span key="dots-start" className="px-2">
            ...
          </span>
        );
      }
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          variant={currentPage === i ? "default" : "outline"}
          size="sm"
          onClick={() => handlePageChange(i)}
        >
          {i}
        </Button>
      );
    }

    // Last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(
          <span key="dots-end" className="px-2">
            ...
          </span>
        );
      }
      pages.push(
        <Button
          key={totalPages}
          variant={currentPage === totalPages ? "default" : "outline"}
          size="sm"
          onClick={() => handlePageChange(totalPages)}
        >
          {totalPages}
        </Button>
      );
    }

    // Next button
    const nextButton = (
      <Button
        key="next"
        variant="outline"
        size="sm"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="gap-1"
      >
        Sau
        <ChevronRight className="w-4 h-4" />
      </Button>
    );

    return (
      <div className="mt-8 mb-4">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {prevButton}
          {pages}
          {nextButton}
        </div>
        <div className="text-center text-sm text-muted-foreground mt-3">
          Hiển thị{" "}
          {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, totalItems)} -{" "}
          {Math.min(currentPage * ITEMS_PER_PAGE, totalItems)} trong tổng số{" "}
          {totalItems} kết quả
        </div>
      </div>
    );
  };

  const renderListings = (filtered: typeof dataListings) => {
    const { items, totalPages, totalItems } = getPaginatedData(filtered);

    return (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.length > 0 &&
            items.map((listing) => (
              <Link key={listing.id} to={`/phong/${listing.id}`}>
                <Card className="overflow-hidden rounded-xl border bg-card hover:shadow-md transition-all duration-200">
                  <div className="relative">
                    <img
                      src={listing.image || "/placeholder.svg"}
                      alt={listing.title}
                      className="w-full h-44 object-cover rounded-t-xl"
                    />

                    {listing.featured && (
                      <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-2.5 py-0.5 rounded-md text-xs font-medium flex items-center gap-1 shadow">
                        <Zap className="w-3 h-3" />
                        Nổi bật
                      </div>
                    )}

                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleFavorite(listing.id);
                      }}
                      className="absolute top-2 left-2 p-2 bg-background border rounded-lg shadow-sm hover:shadow transition"
                      aria-label="Toggle favorite"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          favorites.includes(listing.id)
                            ? "fill-destructive text-destructive"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  </div>

                  <CardContent className="p-4">
                    <h3 className="font-semibold text-base mb-1 line-clamp-2">
                      {listing.title}
                    </h3>

                    <div className="text-sm space-y-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span className="line-clamp-1">
                          {listing.unit.property.address}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4 text-primary" />
                          <span className="font-bold text-primary">
                            {listing.listed_price}đ
                          </span>
                        </div>

                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Square className="w-4 h-4" />
                          <span>{listing.unit.area_sq_m}m²</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
        </div>

        {items.length <= 0 && (
          <div className="w-full min-h-40 flex justify-center items-center">
            <span>Không có kết quả phù hợp</span>
          </div>
        )}

        {/* Pagination */}
        {renderPagination(totalPages, totalItems)}
      </>
    );
  };

  return (
    <div className="pt-2">
      <Tabs defaultValue="all" className="w-full">
        {/* Tabs */}
        <TabsList className="flex flex-wrap gap-x-4 gap-y-2 mb-6 border-b bg-background sticky top-12 z-20">
          <TabsTrigger
            value="all"
            className="px-3 py-2 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary font-medium"
            onClick={() => {
              navigate("/");
              setSearchParams({ page: "1" });
            }}
          >
            Tất cả ({dataListings.length})
          </TabsTrigger>

          {nav.map((item, idx) => (
            <TabsTrigger
              key={idx}
              value={item.value}
              onClick={() => {
                navigate(item.slug);
                setSearchParams({ page: "1" });
              }}
              className="px-3 py-2 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary font-medium"
            >
              {item.label}
            </TabsTrigger>
          ))}

          {/* 🚀 Tab lẻ: Bảng giá dịch vụ */}
          <button
            onClick={() => navigate("/bang-gia-dich-vu")}
            className="px-3 py-2 border-b-2 border-transparent hover:border-primary text-sm font-medium hover:text-primary transition"
          >
            Bảng giá dịch vụ
          </button>
        </TabsList>

        {/* Lọc tỉnh */}
        <ProvinceSelection />

        {/* Nội dung Tabs */}
        {["all", ...nav.map((item) => item.value)].map((value, idx) => {
          const listingsToRender =
            value === "all"
              ? dataListings
              : dataListings.filter((l) => l.category?.value === value);

          return (
            <TabsContent key={idx} value={value} className="mt-0">
              {renderListings(listingsToRender)}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
