"use client";

import type { IAppointment } from "@/lib/dbAppointments";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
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
    accessorKey: "tenant_info.name",
    header: ({ column }) => <ADLColumnHeader column={column} title="Tên" />,
    cell: ({ row }) => (
      <span className="fw-bold">{row.original.tenant_info.name}</span>
    ),
    enableHiding: true,
  },
  {
    accessorKey: "unit_info.property_name",
    header: ({ column }) => <ADLColumnHeader column={column} title="Phòng" />,
    cell: ({ row }) => (
      <span className="fw-bold">{row.original.unit_info.property_name}</span>
    ),
    enableHiding: true,
  },

  {
    accessorKey: "status",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Trạng thái" />
    ),
    cell: ({ row }) => (
      <span className="fw-bold">{row.getValue("status")}</span>
    ),
    enableHiding: true,
  },
  {
    accessorKey: "start_time",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Thời gian" />
    ),
    cell: ({ row }) => {
      const date = format(row.getValue("start_time"), "dd/MM/yyyy HH:mm");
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
