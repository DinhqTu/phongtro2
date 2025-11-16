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
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function CreateProperty() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const form = useForm<UnitCreate>({
    resolver: zodResolver(UnitCreateSchema),
    defaultValues: {
      property_id: "prop-001",
      code: "",
      area_sq_m: 20,
      bedrooms: 1,
      bathrooms: 1,
      base_rent: 8500000,
      status: "available",
    },
  });

  const onSubmit = async (data: UnitCreate) => {
    setIsSubmitting(true);
    try {
      console.log("Submitting UnitCreate:", data);
      // TODO: call API
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Thêm Phòng/Căn Hộ Mới</h1>
          <p className="text-muted-foreground mt-2">
            Nhập thông tin theo schema của hệ thống
          </p>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Mã phòng */}
          <Card>
            <CardHeader>
              <CardTitle>Mã Phòng</CardTitle>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mã</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        placeholder="VD: P201"
                        className="w-full px-4 py-2 border rounded-lg bg-background"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Thông tin cơ bản */}
          <Card>
            <CardHeader>
              <CardTitle>Thông Tin Chi Tiết</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Diện tích */}
              <FormField
                control={form.control}
                name="area_sq_m"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Diện tích (m²)</FormLabel>
                    <FormControl>
                      <input
                        type="number"
                        {...field}
                        className="w-full px-4 py-2 border rounded-lg bg-background"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Phòng ngủ */}
              <FormField
                control={form.control}
                name="bedrooms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Số phòng ngủ</FormLabel>
                    <FormControl>
                      <input
                        type="number"
                        {...field}
                        className="w-full px-4 py-2 border rounded-lg bg-background"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Phòng tắm */}
              <FormField
                control={form.control}
                name="bathrooms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Số phòng tắm</FormLabel>
                    <FormControl>
                      <input
                        type="number"
                        {...field}
                        className="w-full px-4 py-2 border rounded-lg bg-background"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Giá thuê */}
              <FormField
                control={form.control}
                name="base_rent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Giá thuê</FormLabel>
                    <FormControl>
                      <input
                        type="number"
                        {...field}
                        className="w-full px-4 py-2 border rounded-lg bg-background"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Trạng thái */}
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Trạng thái</FormLabel>
                    <FormControl>
                      <select
                        {...field}
                        className="w-full px-4 py-2 border rounded-lg bg-background"
                      >
                        <option value="available">Còn trống</option>
                        <option value="occupied">Đã thuê</option>
                        <option value="maintenance">Đang sửa chữa</option>
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Submit */}
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? "Đang xử lý..." : "Thêm Phòng"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
