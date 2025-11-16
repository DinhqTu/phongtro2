"use client";

import type { IUser } from "@/lib/dbUser";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";
import { ADLColumnHeader } from "./adp-column-header";

export const columns: ColumnDef<IUser>[] = [
  {
    id: "stt",
    header: "#",
    cell: (info) => info.row.index + 1,
    size: 24,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "email",
    header: ({ column }) => <ADLColumnHeader column={column} title="Email" />,
    cell: ({ row }) => <span className="fw-bold">{row.getValue("email")}</span>,
    enableHiding: true,
  },
  {
    accessorKey: "phone",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Số điện thoại" />
    ),
    cell: ({ row }) => <span>{row.getValue("phone")}</span>,
    enableHiding: true,
  },
  {
    accessorKey: "roles",
    header: ({ column }) => <ADLColumnHeader column={column} title="Vai trò" />,
    cell: ({ row }) => {
      const roles = row.original.roles;
      const roleCode = roles && roles.length > 0 ? roles[0].code : "-";
      const roleMap: Record<string, string> = {
        ADMIN: "ADMIN",
        LANDLORD: "LANDLORD",
        TENANT: "TENANT",
      };
      const roleName = roleMap[roleCode] || roleCode;
      return <Badge variant="outline">{roleName}</Badge>;
    },
    enableHiding: true,
  },
  {
    accessorKey: "display_name",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Tên hiển thị" />
    ),
    cell: ({ row }) => {
      const user = row.original;
      const displayName =
        user.landlord_profile?.display_name ||
        user.tenant_profile?.full_name ||
        "-";
      return <span>{displayName}</span>;
    },
    enableHiding: true,
  },
  {
    accessorKey: "verified",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Xác thực" />
    ),
    cell: ({ row }) => {
      const user = row.original;
      const verified =
        user.landlord_profile?.verified ||
        user.tenant_profile?.verified ||
        false;
      return (
        <Badge variant={verified ? "default" : "secondary"}>
          {verified ? (
            <>
              <CheckCircle2 className="mr-1 size-3" />
              Đã xác thực
            </>
          ) : (
            <>
              <XCircle className="mr-1 size-3" />
              Chưa xác thực
            </>
          )}
        </Badge>
      );
    },
    enableHiding: true,
  },
  {
    accessorKey: "kyc_status",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Trạng thái KYC" />
    ),
    cell: ({ row }) => {
      const user = row.original;
      const kycStatus = user.landlord_profile?.kyc_status;

      if (!kycStatus) {
        return <span className="text-muted-foreground">-</span>;
      }

      const statusMap: Record<
        string,
        {
          label: string;
          variant: "default" | "secondary" | "destructive" | "outline";
        }
      > = {
        approved: { label: "Đã duyệt", variant: "default" },
        pending: { label: "Chờ duyệt", variant: "secondary" },
        rejected: { label: "Từ chối", variant: "destructive" },
      };

      const statusInfo = statusMap[kycStatus] || {
        label: kycStatus,
        variant: "outline" as const,
      };

      return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>;
    },
    enableHiding: true,
  },
  {
    accessorKey: "is_active",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Trạng thái" />
    ),
    cell: ({ row }) => {
      const isActive = row.getValue("is_active") as boolean;
      return (
        <Badge variant={isActive ? "default" : "secondary"}>
          {isActive ? (
            <>
              <CheckCircle2 className="mr-1 size-3" />
              Hoạt động
            </>
          ) : (
            <>
              <XCircle className="mr-1 size-3" />
              Không hoạt động
            </>
          )}
        </Badge>
      );
    },
    enableHiding: true,
  },
  // {
  //   accessorKey: "is_locked",
  //   header: ({ column }) => (
  //     <ADLColumnHeader column={column} title="Khóa tài khoản" />
  //   ),
  //   cell: ({ row }) => {
  //     const isLocked = row.getValue("is_locked") as boolean;
  //     return (
  //       <Badge variant={isLocked ? "destructive" : "outline"}>
  //         {isLocked ? (
  //           <>
  //             <Lock className="mr-1 size-3" />
  //             Đã khóa
  //           </>
  //         ) : (
  //           <>
  //             <Unlock className="mr-1 size-3" />
  //             Mở khóa
  //           </>
  //         )}
  //       </Badge>
  //     );
  //   },
  //   enableHiding: true,
  // },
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
  {
    accessorKey: "updated_at",
    header: ({ column }) => (
      <ADLColumnHeader column={column} title="Ngày cập nhật" />
    ),
    cell: ({ row }) => {
      const date = format(new Date(row.getValue("updated_at")), "dd/MM/yyyy");
      return <div>{date}</div>;
    },
    enableHiding: true,
  },
];
