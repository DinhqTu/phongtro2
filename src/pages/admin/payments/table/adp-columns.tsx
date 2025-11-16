"use client";

import type { IPayment } from "../types";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";
import { ADLColumnHeader } from "./adp-column-header";

export const columns: ColumnDef<IPayment>[] = [
  {
    id: "stt",
    header: "#",
    cell: (info) => info.row.index + 1,
    size: 24,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "payment_id",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Mã thanh toán" />
    ),
    cell: ({ row }) => (
      <span className="font-bold">{row.getValue("payment_id")}</span>
    ),
    enableHiding: true,
  },
  {
    accessorKey: "invoice_id",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Mã hóa đơn" />
    ),
    cell: ({ row }) => <span>{row.getValue("invoice_id")}</span>,
    enableHiding: true,
  },
  {
    accessorKey: "provider",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Phương thức" />
    ),
    cell: ({ row }) => {
      const provider = row.getValue("provider") as string;
      const providerMap: Record<string, string> = {
        momo: "MoMo",
        vnpay: "VNPay",
        zalopay: "ZaloPay",
      };
      return (
        <Badge variant="outline">
          {providerMap[provider.toLowerCase()] || provider}
        </Badge>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "amount",
    header: ({ column }) => <ADLColumnHeader column={column} title="Số tiền" />,
    cell: ({ row }) => {
      const amount = row.getValue("amount") as number;
      return (
        <span className="font-semibold">
          {new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(amount)}
        </span>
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
      const normalizedStatus = status?.toLowerCase();

      const statusMap: Record<
        string,
        {
          label: string;
          variant: "default" | "secondary" | "destructive" | "outline";
        }
      > = {
        succeeded: { label: "Thành công", variant: "default" },
        failed: { label: "Thất bại", variant: "destructive" },
        pending: { label: "Đang xử lý", variant: "secondary" },
        cancelled: { label: "Đã hủy", variant: "outline" },
      };

      const statusInfo = statusMap[normalizedStatus] || {
        label: status,
        variant: "outline" as const,
      };

      return (
        <Badge variant={statusInfo.variant}>
          {normalizedStatus === "succeeded" ? (
            <>
              <CheckCircle2 className="mr-1 size-3" />
              {statusInfo.label}
            </>
          ) : normalizedStatus === "failed" ? (
            <>
              <XCircle className="mr-1 size-3" />
              {statusInfo.label}
            </>
          ) : (
            statusInfo.label
          )}
        </Badge>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "invoice.cycle_month",
    header: ({ column }) => <ADLColumnHeader column={column} title="Chu kỳ" />,
    cell: ({ row }) => {
      const cycleMonth = row.original.invoice.cycle_month;
      return <span>{format(new Date(cycleMonth), "MM/yyyy")}</span>;
    },
    enableHiding: true,
  },
  {
    accessorKey: "created_at",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày tạo" />
    ),
    cell: ({ row }) => {
      const date = row.getValue("created_at")
        ? format(new Date(row.getValue("created_at")), "dd/MM/yyyy HH:mm")
        : "-";
      return <div>{date}</div>;
    },
    enableHiding: true,
  },
  {
    accessorKey: "succeeded_at",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày hoàn thành" />
    ),
    cell: ({ row }) => {
      const date = row.original.succeeded_at
        ? format(new Date(row.original.succeeded_at), "dd/MM/yyyy HH:mm")
        : "-";
      return <div>{date}</div>;
    },
    enableHiding: true,
  },
];
