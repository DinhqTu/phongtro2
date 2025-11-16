"use client";

import type { IPricingPlan } from "../types";
import type { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Star, TrendingUp } from "lucide-react";
import { ADLColumnHeader } from "./adp-column-header";

export const columns: ColumnDef<IPricingPlan>[] = [
  {
    id: "stt",
    header: "#",
    cell: (info) => info.row.index + 1,
    size: 24,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "planId",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Mã gói" />
    ),
    cell: ({ row }) => (
      <span className="font-bold">{row.getValue("planId")}</span>
    ),
    enableHiding: true,
  },
  {
    accessorKey: "planName",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Tên gói" />
    ),
    cell: ({ row }) => <span className="font-semibold">{row.getValue("planName")}</span>,
    enableHiding: true,
  },
  {
    accessorKey: "description",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Mô tả" />
    ),
    cell: ({ row }) => {
      const description = row.getValue("description") as string;
      return (
        <span className="max-w-[300px] truncate" title={description}>
          {description}
        </span>
      );
    },
    enableHiding: true,
  },
  {
    id: "monthlyPrice",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Giá tháng" />
    ),
    cell: ({ row }) => {
      const monthlyCycle = row.original.billingCycles.find(
        (bc) => bc.cycle === "monthly"
      );
      const price = monthlyCycle?.price ?? 0;
      return (
        <span className="font-semibold">
          {new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(price)}
        </span>
      );
    },
    enableHiding: true,
  },
  {
    id: "yearlyPrice",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Giá năm" />
    ),
    cell: ({ row }) => {
      const yearlyCycle = row.original.billingCycles.find(
        (bc) => bc.cycle === "yearly"
      );
      if (!yearlyCycle) return <span className="text-muted-foreground">-</span>;
      const price = yearlyCycle.price;
      return (
        <span className="font-semibold">
          {new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(price)}
        </span>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "features",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Số tính năng" />
    ),
    cell: ({ row }) => {
      const features = row.original.features;
      const enabledCount = features.filter((f) => f.enabled).length;
      return (
        <span>
          {enabledCount}/{features.length}
        </span>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "recommended",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Đề xuất" />
    ),
    cell: ({ row }) => {
      const recommended = row.getValue("recommended") as boolean;
      return (
        <Badge variant={recommended ? "default" : "outline"}>
          {recommended ? (
            <>
              <Star className="mr-1 size-3" />
              Đề xuất
            </>
          ) : (
            "-"
          )}
        </Badge>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "isPopular",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Phổ biến" />
    ),
    cell: ({ row }) => {
      const isPopular = row.getValue("isPopular") as boolean;
      return (
        <Badge variant={isPopular ? "default" : "outline"}>
          {isPopular ? (
            <>
              <TrendingUp className="mr-1 size-3" />
              Phổ biến
            </>
          ) : (
            "-"
          )}
        </Badge>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "usage.maxUsers",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Số user tối đa" />
    ),
    cell: ({ row }) => {
      const maxUsers = row.original.usage.maxUsers;
      return (
        <span>{maxUsers === null ? "Không giới hạn" : maxUsers}</span>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "usage.storageLimitGB",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Dung lượng (GB)" />
    ),
    cell: ({ row }) => {
      const storage = row.original.usage.storageLimitGB;
      return (
        <span>{storage === null ? "Không giới hạn" : `${storage} GB`}</span>
      );
    },
    enableHiding: true,
  },
];

