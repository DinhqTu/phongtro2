"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { UnitCreateSchema, type UnitCreate } from "@/schemas/unit.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function UpdateUnit() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const form = useForm<UnitCreate>({
    resolver: zodResolver(UnitCreateSchema),
    defaultValues: {
      property_id: "",
      code: "",
      area_sq_m: 20,
      bedrooms: 1,
      bathrooms: 1,
      base_rent: 0,
      status: "available",
    },
  });

  // Load data
  useEffect(() => {
    const fetchUnit = async () => {
      if (!id) return;

      setIsLoading(true);
      try {
        console.log("[v0] Fetching unit with id:", id);

        // TODO: Replace mock with real API
        const mockUnit: UnitCreate = {
          property_id: "prop-001",
          code: "P201",
          area_sq_m: 25,
          bedrooms: 1,
          bathrooms: 1,
          base_rent: 8500000,
          status: "available",
        };

        form.reset(mockUnit);
      } catch (error) {
        console.error("[v0] Error fetching unit:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUnit();
  }, [id, form]);

  // Submit
  const onSubmit: SubmitHandler<UnitCreate> = async (data) => {
    setIsSubmitting(true);
    try {
      console.log("[v0] Updating unit:", data);

      // TODO: Call PUT /units/:id
    } catch (error) {
      console.error("[v0] Error updating unit:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoBack = () => navigate(-1);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button
          className="hover:bg-transparent dark:hover:bg-transparent hover:text-muted-foreground cursor-pointer"
          variant="ghost"
          size="icon"
          onClick={handleGoBack}
        >
          <ArrowLeft size={20} />
        </Button>

        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Cập Nhật Phòng/Căn Hộ
          </h1>
          <p className="text-muted-foreground mt-2">
            Điều chỉnh thông tin phòng cho thuê
          </p>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Unit Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>Thông Tin Cơ Bản</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="property_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      ID Tòa Nhà <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        placeholder="prop-001"
                        className="input"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Mã phòng <span className="text-red-500">*</span>
                    </FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        placeholder="VD: P201"
                        className="input"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="area_sq_m"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Diện tích (m²)</FormLabel>
                    <FormControl>
                      <input type="number" {...field} className="input" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="bedrooms"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phòng ngủ</FormLabel>
                      <FormControl>
                        <input type="number" {...field} className="input" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="bathrooms"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phòng tắm</FormLabel>
                      <FormControl>
                        <input type="number" {...field} className="input" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="base_rent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tiền thuê cơ bản (VNĐ)</FormLabel>
                    <FormControl>
                      <input type="number" {...field} className="input" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Trạng thái</FormLabel>
                    <FormControl>
                      <select {...field} className="input">
                        <option value="available">Còn trống</option>
                        <option value="occupied">Đã thuê</option>
                        <option value="maintenance">Bảo trì</option>
                      </select>
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex gap-3">
            <Button
              type="submit"
              className="flex-1"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Đang xử lý..." : "Cập Nhật"}
            </Button>

            <Link to="/dashboard" className="flex-1">
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full"
              >
                Hủy
              </Button>
            </Link>
          </div>
        </form>
      </Form>
    </div>
  );
}
