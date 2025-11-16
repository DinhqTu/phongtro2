"use client";

import type { IListing } from "../types";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";
import { ADLColumnHeader } from "./adp-column-header";
import { EListingStatus } from "@/lib/dbListings";

export const columns: ColumnDef<IListing>[] = [
  {
    id: "stt",
    header: "#",
    cell: (info) => info.row.index + 1,
    size: 24,
    enableSorting: false,
    enableHiding: false,
  },
  // {
  //   accessorKey: "id",
  //   header: ({ column }) => <ADLColumnHeader column={column} title="ID" />,
  //   cell: ({ row }) => <span className="fw-bold">{row.getValue("id")}</span>,
  //   enableHiding: true,
  // },
  // {
  //   accessorKey: "unitId",
  //   header: ({ column }) => (
  //     <ADLColumnHeader column={column} title="Unit ID" />
  //   ),
  //   cell: ({ row }) => <span>{row.getValue("unitId")}</span>,
  //   enableHiding: true,
  // },
  // {
  //   accessorKey: "landlordId",
  //   header: ({ column }) => (
  //     <ADLColumnHeader column={column} title="Landlord ID" />
  //   ),
  //   cell: ({ row }) => <span>{row.getValue("landlordId")}</span>,
  //   enableHiding: true,
  // },
  {
    accessorKey: "title",
    header: ({ column }) => <ADLColumnHeader column={column} title="Tiêu đề" />,
    cell: ({ row }) => <span>{row.getValue("title")}</span>,
    enableHiding: true,
  },
  {
    accessorKey: "description",
    header: ({ column }) => <ADLColumnHeader column={column} title="Mô tả" />,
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
    accessorKey: "listedPrice",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Giá niêm yết" />
    ),
    cell: ({ row }) => {
      const price = row.getValue("listedPrice") as number;
      return (
        <span>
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
    accessorKey: "isPublic",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Công khai" />
    ),
    cell: ({ row }) => {
      const isPublic = row.getValue("isPublic") as boolean;
      return (
        <Badge variant={isPublic ? "default" : "secondary"}>
          {isPublic ? (
            <>
              <CheckCircle2 className="mr-1 size-3" />
              Công khai
            </>
          ) : (
            <>
              <XCircle className="mr-1 size-3" />
              Riêng tư
            </>
          )}
        </Badge>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Trạng thái" />
    ),
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      // Normalize status to lowercase for comparison
      const normalizedStatus = status?.toLowerCase();

      const statusMap: Record<
        string,
        {
          label: string;
          variant: "default" | "secondary" | "destructive" | "outline";
        }
      > = {
        [EListingStatus.PENDING]: { label: "Chờ duyệt", variant: "secondary" },
        [EListingStatus.APPROVED]: { label: "Đã duyệt", variant: "default" },
        [EListingStatus.REJECTED]: { label: "Từ chối", variant: "destructive" },
        [EListingStatus.ACTIVE]: { label: "Hoạt động", variant: "default" },
        [EListingStatus.INACTIVE]: {
          label: "Không hoạt động",
          variant: "outline",
        },
      };

      const statusInfo = statusMap[normalizedStatus] || {
        label: status,
        variant: "outline" as const,
      };

      return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>;
    },
    enableHiding: true,
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày tạo" />
    ),
    cell: ({ row }) => {
      const date = row.getValue("createdAt")
        ? format(new Date(row.getValue("createdAt")), "dd/MM/yyyy")
        : "-";
      return <div>{date}</div>;
    },
    enableHiding: true,
  },
  {
    accessorKey: "updatedAt",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày cập nhật" />
    ),
    cell: ({ row }) => {
      const date = row.getValue("updatedAt")
        ? format(new Date(row.getValue("updatedAt")), "dd/MM/yyyy")
        : "-";
      return <div>{date}</div>;
    },
    enableHiding: true,
  },
];
