"use client";

import type { IAppointment } from "../types";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Clock, Calendar } from "lucide-react";
import { ADLColumnHeader } from "./adp-column-header";

export const columns: ColumnDef<IAppointment>[] = [
  {
    id: "stt",
    header: "#",
    cell: (info) => info.row.index + 1,
    size: 24,
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: "tenant_name",
    accessorFn: (row) => row.tenant_info.name,
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Người thuê" />
    ),
    cell: ({ row }) => {
      const tenant = row.original.tenant_info;
      return (
        <div className="flex flex-col">
          <span className="font-medium">{tenant.name}</span>
          <span className="text-xs text-muted-foreground">{tenant.phone}</span>
        </div>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "unit_info.code",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Mã phòng" />
    ),
    cell: ({ row }) => {
      const unit = row.original.unit_info;
      return (
        <div className="flex flex-col">
          <span className="font-medium">{unit.code}</span>
          <span className="text-xs text-muted-foreground truncate max-w-[200px]">
            {unit.property_name}
          </span>
        </div>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "unit_info.address",
    header: ({ column }) => <ADLColumnHeader column={column} title="Địa chỉ" />,
    cell: ({ row }) => {
      const address = row.original.unit_info.address;
      return (
        <span className="max-w-[250px] truncate" title={address}>
          {address}
        </span>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "unit_info.rent",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Giá thuê" />
    ),
    cell: ({ row }) => {
      const rent = row.original.unit_info.rent;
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
    accessorKey: "landlord_info.name",
    header: ({ column }) => <ADLColumnHeader column={column} title="Chủ nhà" />,
    cell: ({ row }) => {
      const landlord = row.original.landlord_info;
      return (
        <div className="flex flex-col">
          <span className="font-medium">{landlord.name}</span>
          <span className="text-xs text-muted-foreground">
            {landlord.phone}
          </span>
        </div>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "start_time",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Thời gian hẹn" />
    ),
    cell: ({ row }) => {
      const date = new Date(row.original.start_time);
      return (
        <div className="flex flex-col">
          <span>{format(date, "dd/MM/yyyy")}</span>
          <span className="text-xs text-muted-foreground">
            {format(date, "HH:mm")}
          </span>
        </div>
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

      const statusMap: Record<
        string,
        {
          label: string;
          variant: "default" | "secondary" | "destructive" | "outline";
          icon: React.ReactNode;
        }
      > = {
        pending: {
          label: "Chờ xác nhận",
          variant: "secondary",
          icon: <Clock className="mr-1 size-3" />,
        },
        confirmed: {
          label: "Đã xác nhận",
          variant: "default",
          icon: <CheckCircle2 className="mr-1 size-3" />,
        },
        rejected: {
          label: "Đã từ chối",
          variant: "destructive",
          icon: <XCircle className="mr-1 size-3" />,
        },
        rescheduled: {
          label: "Đã dời lịch",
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
    accessorKey: "note",
    header: ({ column }) => <ADLColumnHeader column={column} title="Ghi chú" />,
    cell: ({ row }) => {
      const note = row.getValue("note") as string | undefined;
      if (!note) return <span className="text-muted-foreground">-</span>;
      return (
        <span className="max-w-[200px] truncate" title={note}>
          {note}
        </span>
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
