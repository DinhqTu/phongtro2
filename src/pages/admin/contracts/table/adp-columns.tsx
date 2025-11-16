"use client";

import type { IContract } from "../types";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Clock, Calendar } from "lucide-react";
import { ADLColumnHeader } from "./adp-column-header";

export const columns: ColumnDef<IContract>[] = [
  {
    id: "stt",
    header: "#",
    cell: (info) => info.row.index + 1,
    size: 24,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Tên hợp đồng" />
    ),
    cell: ({ row }) => <span className="font-medium">{row.getValue("name")}</span>,
    enableHiding: true,
  },
  {
    id: "tenant_name",
    accessorFn: (row) => row.tenant.full_name,
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Người thuê" />
    ),
    cell: ({ row }) => {
      const tenant = row.original.tenant;
      return (
        <div className="flex flex-col">
          <span className="font-medium">{tenant.full_name}</span>
          <span className="text-xs text-muted-foreground">{tenant.phone}</span>
        </div>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "unit.code",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Mã phòng" />
    ),
    cell: ({ row }) => {
      const unit = row.original.unit;
      return (
        <div className="flex flex-col">
          <span className="font-medium">{unit.code}</span>
          <span className="text-xs text-muted-foreground truncate max-w-[200px]">
            {unit.property.name}
          </span>
        </div>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "unit.property.address",
    header: ({ column }) => <ADLColumnHeader column={column} title="Địa chỉ" />,
    cell: ({ row }) => {
      const address = row.original.unit.property.address;
      return (
        <span className="max-w-[250px] truncate" title={address}>
          {address}
        </span>
      );
    },
    enableHiding: true,
  },
  {
    id: "landlord_name",
    accessorFn: (row) => row.landlord.display_name,
    header: ({ column }) => <ADLColumnHeader column={column} title="Chủ nhà" />,
    cell: ({ row }) => {
      const landlord = row.original.landlord;
      return (
        <div className="flex flex-col">
          <span className="font-medium">{landlord.display_name}</span>
          <span className="text-xs text-muted-foreground">
            {landlord.phone}
          </span>
        </div>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "monthly_rent",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Giá thuê/tháng" />
    ),
    cell: ({ row }) => {
      const rent = row.getValue("monthly_rent") as number;
      return (
        <span>
          {new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(rent)}
        </span>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "deposit_amount",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Tiền cọc" />
    ),
    cell: ({ row }) => {
      const deposit = row.getValue("deposit_amount") as number;
      return (
        <span>
          {new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(deposit)}
        </span>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "start_date",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày bắt đầu" />
    ),
    cell: ({ row }) => {
      const date = new Date(row.getValue("start_date"));
      return <div>{format(date, "dd/MM/yyyy")}</div>;
    },
    enableHiding: true,
  },
  {
    accessorKey: "end_date",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày kết thúc" />
    ),
    cell: ({ row }) => {
      const date = new Date(row.getValue("end_date"));
      return <div>{format(date, "dd/MM/yyyy")}</div>;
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

      const statusMap: Record<
        string,
        {
          label: string;
          variant: "default" | "secondary" | "destructive" | "outline";
          icon: React.ReactNode;
        }
      > = {
        active: {
          label: "Đang hoạt động",
          variant: "default",
          icon: <CheckCircle2 className="mr-1 size-3" />,
        },
        expired: {
          label: "Đã hết hạn",
          variant: "secondary",
          icon: <Clock className="mr-1 size-3" />,
        },
        cancelled: {
          label: "Đã hủy",
          variant: "destructive",
          icon: <XCircle className="mr-1 size-3" />,
        },
        pending: {
          label: "Chờ xử lý",
          variant: "outline",
          icon: <Calendar className="mr-1 size-3" />,
        },
      };

      const statusInfo = statusMap[status] || {
        label: status,
        variant: "outline" as const,
        icon: null,
      };

      return (
        <Badge variant={statusInfo.variant}>
          {statusInfo.icon}
          {statusInfo.label}
        </Badge>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "created_at",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày tạo" />
    ),
    cell: ({ row }) => {
      const date = format(new Date(row.getValue("created_at")), "dd/MM/yyyy");
      return <div>{date}</div>;
    },
    enableHiding: true,
  },
];

