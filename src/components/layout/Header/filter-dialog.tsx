"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AirVent,
  Clock,
  Droplet,
  Home,
  Lock,
  ParkingCircle,
  Search,
  Shield,
  ShoppingCart,
  UtensilsCrossed,
  Warehouse,
  WashingMachine,
  Wifi,
} from "lucide-react";
import { useEffect, useState } from "react";

interface PriceRange {
  label: string;
  min: number;
  max: number | null;
}

interface AreaRange {
  label: string;
  min: number;
  max: number | null;
}

export interface FilterState {
  priceRange: PriceRange | null;
  areaRange: AreaRange | null;
  provinceCode: string; // now codename
  wardCode: string; // now codename
  categories: string[];
  amenities: string[];
}

interface Province {
  code: number;
  name: string;
  codename: string;
}

interface Ward {
  code: number;
  name: string;
  codename: string;
}

interface FilterDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  searchTerm: string;
  onSearch: (filters: FilterState, searchTerm: string) => void;
}

const navItems = [
  { label: "Phòng Trọ", href: "/phong-tro" },
  { label: "Nhà Nguyên Căn", href: "/nha-nguyen-can" },
  { label: "Căn Hộ", href: "/can-ho" },
  { label: "Chung Cư Mini", href: "/chung-cu-mini" },
  { label: "Phòng Ở Ghép", href: "/phong-o-ghep" },
  { label: "Ký Túc Xá", href: "/ky-tuc-xa" },
  { label: "Căn Hộ Dịch Vụ", href: "/can-ho-dich-vu" },
  { label: "Mặt Bằng Kinh Doanh", href: "/mat-bang-kinh-doanh" },
  { label: "Văn Phòng Cho Thuê", href: "/van-phong" },
  { label: "Shop / Kiot", href: "/kiot-shop" },
  { label: "Biệt Thự / Nhà Cao Cấp", href: "/biet-thu" },
  { label: "Penthouse & Duplex", href: "/penthouse-duplex" },
];

const amenities = [
  { name: "Máy Lạnh", icon: AirVent, slug: "may-lanh" },
  { name: "Không Chung Chủ", icon: Lock, slug: "khong-chung-chu" },
  { name: "Giờ Giấc Tự Do", icon: Clock, slug: "gio-giac-tu-do" },
  { name: "Bảo Vệ 24/24", icon: Shield, slug: "bao-ve-24-24" },
  { name: "Có Bếp", icon: UtensilsCrossed, slug: "co-bep" },
  { name: "Thang Máy", icon: Warehouse, slug: "thang-may" },
  { name: "Có Gác", icon: Home, slug: "co-gac" },
  { name: "WiFi Miễn Phí", icon: Wifi, slug: "wifi-mien-phi" },
  { name: "Nước Nóng", icon: Droplet, slug: "nuoc-nong" },
  { name: "Giặt Tự Động", icon: WashingMachine, slug: "giat-tu-dong" },
  { name: "Để Xe", icon: ParkingCircle, slug: "de-xe" },
  { name: "Gần Chợ", icon: ShoppingCart, slug: "gan-cho" },
];

const priceRanges: PriceRange[] = [
  { label: "Dưới 1 triệu", min: 0, max: 1000000 },
  { label: "1 - 2 triệu", min: 1000000, max: 2000000 },
  { label: "2 - 3 triệu", min: 2000000, max: 3000000 },
  { label: "3 - 5 triệu", min: 3000000, max: 5000000 },
  { label: "5 - 7 triệu", min: 5000000, max: 7000000 },
  { label: "7 - 10 triệu", min: 7000000, max: 10000000 },
  { label: "Trên 10 triệu", min: 10000000, max: null },
];

const areaRanges: AreaRange[] = [
  { label: "Dưới 20m²", min: 0, max: 20 },
  { label: "20 - 30m²", min: 20, max: 30 },
  { label: "30 - 40m²", min: 30, max: 40 },
  { label: "40 - 60m²", min: 40, max: 60 },
  { label: "60 - 80m²", min: 60, max: 80 },
  { label: "Trên 80m²", min: 80, max: null },
];

export default function FilterDialog({
  isOpen,
  onOpenChange,
  searchTerm,
  onSearch,
}: FilterDialogProps) {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: null,
    areaRange: null,
    provinceCode: "",
    wardCode: "",
    categories: [],
    amenities: [],
  });

  const [provinces, setProvinces] = useState<Province[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);
  const [loading, setLoading] = useState({
    provinces: false,
    wards: false,
  });

  // Load provinces
  useEffect(() => {
    const fetchProvinces = async () => {
      setLoading((p) => ({ ...p, provinces: true }));
      try {
        const res = await fetch("https://provinces.open-api.vn/api/v2/p/");
        const data = await res.json();
        setProvinces(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading((p) => ({ ...p, provinces: false }));
      }
    };
    fetchProvinces();
  }, []);

  // Load wards when province changes — using codename but fetch via code
  useEffect(() => {
    if (!filters.provinceCode) {
      setWards([]);
      return;
    }

    const selectedProvince = provinces.find(
      (p) => p.codename === filters.provinceCode
    );
    if (!selectedProvince) return;

    const fetchWards = async () => {
      setLoading((p) => ({ ...p, wards: true }));
      try {
        const res = await fetch(
          `https://provinces.open-api.vn/api/v2/p/${selectedProvince.code}?depth=2`
        );
        const data = await res.json();

        const allWards: Ward[] = data.wards;

        setWards(allWards);
        setFilters((prev) => ({ ...prev, wardCode: "" }));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading((p) => ({ ...p, wards: false }));
      }
    };

    fetchWards();
  }, [filters.provinceCode, provinces]);

  const handleSearch = () => {
    onSearch(filters, searchTerm);
    onOpenChange(false);
  };

  const resetFilters = () => {
    setFilters({
      priceRange: null,
      areaRange: null,
      provinceCode: "",
      wardCode: "",
      categories: [],
      amenities: [],
    });
    setWards([]);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent
        className="p-0 max-h-[90vh]"
        style={{ maxWidth: "1200px", width: "55vw" }}
      >
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle>Bộ Lọc Tìm Kiếm</DialogTitle>
        </DialogHeader>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Giá */}
            <div>
              <h3 className="font-semibold mb-3 text-foreground">Mức Giá</h3>
              <ScrollArea className="h-48">
                <RadioGroup
                  value={
                    filters.priceRange ? JSON.stringify(filters.priceRange) : ""
                  }
                  onValueChange={(value) =>
                    setFilters((prev) => ({
                      ...prev,
                      priceRange: value ? JSON.parse(value) : null,
                    }))
                  }
                >
                  {priceRanges.map((range, idx) => (
                    <div key={idx} className="flex items-center space-x-2 py-2">
                      <RadioGroupItem
                        value={JSON.stringify(range)}
                        id={`price-${idx}`}
                      />
                      <Label htmlFor={`price-${idx}`}>{range.label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </ScrollArea>
            </div>

            {/* Diện tích */}
            <div>
              <h3 className="font-semibold mb-3 text-foreground">Diện Tích</h3>
              <ScrollArea className="h-48">
                <RadioGroup
                  value={
                    filters.areaRange ? JSON.stringify(filters.areaRange) : ""
                  }
                  onValueChange={(value) =>
                    setFilters((prev) => ({
                      ...prev,
                      areaRange: value ? JSON.parse(value) : null,
                    }))
                  }
                >
                  {areaRanges.map((range, idx) => (
                    <div key={idx} className="flex items-center space-x-2 py-2">
                      <RadioGroupItem
                        value={JSON.stringify(range)}
                        id={`area-${idx}`}
                      />
                      <Label htmlFor={`area-${idx}`}>{range.label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </ScrollArea>
            </div>

            {/* Khu vực */}
            <div>
              <h3 className="font-semibold mb-3 text-foreground">Khu Vực</h3>
              <div className="space-y-3">
                {/* Tỉnh / Thành phố */}
                <Select
                  value={filters.provinceCode}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, provinceCode: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn Tỉnh / Thành phố" />
                  </SelectTrigger>
                  <SelectContent>
                    {loading.provinces ? (
                      <SelectItem value="loading" disabled>
                        Đang tải...
                      </SelectItem>
                    ) : (
                      provinces.map((p) => (
                        <SelectItem key={p.code} value={p.codename}>
                          {p.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>

                {/* Phường / Xã */}
                <Select
                  value={filters.wardCode}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, wardCode: value }))
                  }
                  disabled={!filters.provinceCode}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn Phường / Xã" />
                  </SelectTrigger>
                  <SelectContent>
                    {wards.map((w) => (
                      <SelectItem key={w.code} value={w.codename}>
                        {w.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Danh mục */}
            <div className="lg:col-span-2">
              <h3 className="font-semibold mb-3 text-foreground">Danh Mục</h3>
              <ScrollArea className="h-48">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 pr-4">
                  {navItems.map((item) => (
                    <div
                      key={item.href}
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        id={`cat-${item.href}`}
                        checked={filters.categories.includes(item.href)}
                        onCheckedChange={() =>
                          setFilters((prev) => ({
                            ...prev,
                            categories: prev.categories.includes(item.href)
                              ? prev.categories.filter((c) => c !== item.href)
                              : [...prev.categories, item.href],
                          }))
                        }
                      />
                      <Label htmlFor={`cat-${item.href}`} className="text-sm">
                        {item.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Tiện ích */}
            <div className="lg:col-span-3">
              <h3 className="font-semibold mb-3 text-foreground">
                Điểm Nổi Bật
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                {amenities.map((amenity) => {
                  const Icon = amenity.icon;
                  return (
                    <Label
                      key={amenity.slug}
                      htmlFor={`amenity-${amenity.slug}`}
                      className={`flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer transition-all hover:border-primary ${
                        filters.amenities.includes(amenity.slug)
                          ? "border-primary bg-primary/10"
                          : "border-border"
                      }`}
                    >
                      <Checkbox
                        id={`amenity-${amenity.slug}`}
                        checked={filters.amenities.includes(amenity.slug)}
                        onCheckedChange={() =>
                          setFilters((prev) => ({
                            ...prev,
                            amenities: prev.amenities.includes(amenity.slug)
                              ? prev.amenities.filter((a) => a !== amenity.slug)
                              : [...prev.amenities, amenity.slug],
                          }))
                        }
                        className="hidden"
                      />
                      <Icon className="w-5 h-5" />
                      <span className="text-xs font-medium">
                        {amenity.name}
                      </span>
                    </Label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t">
            <Button variant="outline" onClick={resetFilters}>
              Đặt Lại
            </Button>
            <Button onClick={handleSearch} className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Tìm Kiếm
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
