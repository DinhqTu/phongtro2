"use client";

// import { ColumnDef } from "@tanstack/react-table";

import type { IListing } from "@/lib/dbListings";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ADLColumnHeader } from "./adl-column-header";

export const columns: ColumnDef<IListing>[] = [
  {
    id: "stt",
    header: "#",
    cell: (info) => info.row.index + 1,
    size: 24,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "title",
    header: ({ column }) => <ADLColumnHeader column={column} title="Tiêu đề" />,
    cell: ({ row }) => (
      <span className="fw-bold">{row.getValue("title") || "Báo cáo"}</span>
    ),
    enableHiding: true,
  },
  {
    accessorKey: "description",
    header: ({ column }) => <ADLColumnHeader column={column} title="Mô tả" />,
    cell: ({ row }) => <div>{row.getValue("description")}</div>,
    enableHiding: true,
  },
  {
    accessorKey: "listed_price",
    header: ({ column }) => <ADLColumnHeader column={column} title="Giá" />,
    cell: ({ row }) => <div>{row.getValue("listed_price")}</div>,
    enableHiding: true,
  },
  {
    accessorKey: "is_public",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Công khai" />
    ),
    cell: ({ row }) => <div>{row.getValue("listed_price")}</div>,
    enableHiding: true,
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Trạng thái" />
    ),
    cell: ({ row }) => <div>{row.getValue("listed_price")}</div>,
    enableHiding: true,
  },
  {
    accessorKey: "category.label",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Danh mục" />
    ),
    cell: ({ row }) => <div>{row.original.category.label}</div>,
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
