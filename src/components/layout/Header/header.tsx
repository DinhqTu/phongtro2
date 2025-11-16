"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useLogout } from "@/hooks/useAuth";
import { useToast } from "@/hooks/useToast";
import { useAuth } from "@/store";
import { Home, LogOut, MapPin, Menu, User, X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FilterDialog, { type FilterState } from "./filter-dialog";

const navItems = [
  { label: "Phòng Trọ", href: "/phong-tro" },
  { label: "Nhà Nguyên Căn", href: "/nha-nguyen-can" },
  { label: "Căn Hộ", href: "/can-ho" },
  { label: "Chung Cư Mini", href: "/chung-cu-mini" },
  { label: "Phòng Ở Ghép", href: "/phong-o-ghep" },
  { label: "Ký Túc Xá", href: "/ky-tuc-xa" },
  { label: "Căn Hộ Dịch Vụ", href: "/can-ho-dich-vu" },
  { label: "Mặt Bằng", href: "/mat-bang" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const navigate = useNavigate();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  const logoutMutation = useLogout();
  const toast = useToast();

  const handleSearch = (filters: FilterState, searchTerm: string) => {
    const params = new URLSearchParams();

    // --- Province & Ward ---
    if (filters.provinceCode) {
      params.set("province", filters.provinceCode);
    }

    if (filters.wardCode) {
      params.set("ward", filters.wardCode);
    }

    // --- Price Range ---
    if (filters.priceRange?.min != null) {
      params.set("price_min", filters.priceRange.min.toString());
    }
    if (filters.priceRange?.max != null) {
      params.set("price_max", filters.priceRange.max.toString());
    }

    // --- Area Range ---
    if (filters.areaRange?.min != null) {
      params.set("area_min", filters.areaRange.min.toString());
    }
    if (filters.areaRange?.max != null) {
      params.set("area_max", filters.areaRange.max.toString());
    }

    // --- Categories (array → comma separated) ---
    if (filters.categories?.length) {
      params.set("categories", filters.categories.join(","));
    }

    // --- Amenities (array → comma separated) ---
    if (filters.amenities?.length) {
      params.set("amenities", filters.amenities.join(","));
    }

    // --- Search term ---
    if (searchTerm) {
      params.set("search", searchTerm.trim());
    }

    // Convert to query string
    const query = params.toString();

    console.log("Final Query:", query);

    // Optional: navigate to new URL
    navigate(`/search?${query}`);

    return query;
  };

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      logout(); // Clear Zustand state
      toast.success("Đăng xuất thành công");
      navigate("/");
    } catch {
      // Even if API fails, clear local state
      logout();
      toast.success("Đã đăng xuất");
      navigate("/");
    }
  };
  const roleRouteMap: Record<string, string> = {
    ADMIN: "/admin",
    MANAGER: "/manager",
    LANDLORD: "/landlord",
  };

  const role = user?.roles[0]?.toUpperCase() || "GUEST";
  const path = roleRouteMap[role] || "/";
  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-xl text-primary flex-shrink-0"
          >
            <Home className="w-6 h-6" />
            <span className="hidden sm:inline">Phòng Trọ</span>
          </Link>

          <div className="flex items-center flex-1 max-w-md">
            <div className="relative w-full">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Tìm theo địa điểm..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          {/* Button bộ lọc */}
          <Button onClick={() => setIsFilterOpen(true)}>Bộ lọc</Button>

          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <User className="w-4 h-4" />
                    <span className="max-w-[150px] truncate">
                      {user.email || user.name || "Tài khoản"}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user.name || "Người dùng"}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      <span>Hồ sơ</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to={path} className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      <span>Quản lý {user?.roles[0]}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer text-destructive focus:text-destructive"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Đăng xuất</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link to="/auth/login">
                  <Button variant="outline">Đăng Nhập</Button>
                </Link>
                <Button>Đăng Tin</Button>
              </>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-background p-4">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t">
                {isAuthenticated && user ? (
                  <>
                    <div className="px-2 py-1.5 text-sm">
                      <p className="font-medium">{user.name || "Người dùng"}</p>
                      <p className="text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={handleLogout}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Đăng Xuất
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/auth/login" className="w-full">
                      <Button variant="outline" className="w-full">
                        Đăng Nhập
                      </Button>
                    </Link>
                    <Button className="w-full">Đăng Tin</Button>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>
      {/* UI bộ lọc */}
      <FilterDialog
        isOpen={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        searchTerm={searchTerm}
        onSearch={handleSearch}
      />
    </>
  );
}
