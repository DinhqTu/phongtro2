"use client";

import type { IContract } from "@/lib/dbContracts";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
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
    header: ({ column }) => <ADLColumnHeader column={column} title="Tên" />,
    cell: ({ row }) => <span className="fw-bold">{row.getValue("name")}</span>,
    enableHiding: true,
  },
  {
    accessorKey: "tenant.display_name",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Người thuê" />
    ),
    cell: ({ row }) => (
      <span className="fw-bold">{row.original.tenant.display_name}</span>
    ),
    enableHiding: true,
  },

  {
    accessorKey: "monthly_rent",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Tiền thuê hàng tháng" />
    ),
    cell: ({ row }) => (
      <span className="fw-bold">{row.getValue("monthly_rent")}</span>
    ),
    enableHiding: true,
  },
  {
    accessorKey: "deposit_amount",
    header: ({ column }) => <ADLColumnHeader column={column} title="Cọc" />,
    cell: ({ row }) => (
      <span className="fw-bold">{row.getValue("deposit_amount")}</span>
    ),
    enableHiding: true,
  },
  {
    accessorKey: "deposit_amount",
    header: ({ column }) => <ADLColumnHeader column={column} title="Cọc" />,
    cell: ({ row }) => (
      <span className="fw-bold">{row.getValue("deposit_amount")}</span>
    ),
    enableHiding: true,
  },
  {
    accessorKey: "start_date",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày hiệu lực" />
    ),
    cell: ({ row }) => {
      const date = format(row.getValue("start_date"), "dd/MM/yyyy");
      return <div>{date}</div>;
    },
    enableHiding: true,
  },
  {
    accessorKey: "end_date",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày kết thúc" />
    ),
    cell: ({ row }) => {
      const date = format(row.getValue("end_date"), "dd/MM/yyyy");
      return <div>{date}</div>;
    },
    enableHiding: true,
  },
  {
    accessorKey: "created_at",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày tạo" />
    ),
    cell: ({ row }) => {
      const date = format(row.getValue("created_at"), "dd/MM/yyyy");
      return <div>{date}</div>;
    },
    enableHiding: true,
  },
];
