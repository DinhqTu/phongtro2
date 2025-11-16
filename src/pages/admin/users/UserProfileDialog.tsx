"use client";

import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import type { IUser } from "@/lib/dbUser";
import { format } from "date-fns";
import {
  CheckCircle2,
  XCircle,
  Mail,
  Phone,
  User,
  Shield,
  Calendar,
  Lock,
  Unlock,
} from "lucide-react";

interface UserProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: IUser | null;
}

export function UserProfileDialog({
  open,
  onOpenChange,
  user,
}: UserProfileDialogProps) {
  if (!user) return null;

  const roleCode =
    user.roles && user.roles.length > 0 ? user.roles[0].code : "-";
  const roleName =
    user.roles && user.roles.length > 0 ? user.roles[0].name : "-";
  const displayName =
    user.landlord_profile?.display_name ||
    user.tenant_profile?.full_name ||
    "-";
  const verified =
    user.landlord_profile?.verified || user.tenant_profile?.verified || false;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <User className="size-6" />
            Thông tin người dùng
          </DialogTitle>
          <DialogDescription>
            Chi tiết thông tin tài khoản và profile của người dùng
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Thông tin cơ bản */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <User className="size-5" />
              Thông tin cơ bản
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-muted-foreground">
                  Email
                </label>
                <div className="flex items-center gap-2">
                  <Mail className="size-4 text-muted-foreground" />
                  <span className="font-medium">{user.email}</span>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-muted-foreground">
                  Số điện thoại
                </label>
                <div className="flex items-center gap-2">
                  <Phone className="size-4 text-muted-foreground" />
                  <span className="font-medium">{user.phone}</span>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-muted-foreground">
                  Tên hiển thị
                </label>
                <div className="flex items-center gap-2">
                  <User className="size-4 text-muted-foreground" />
                  <span className="font-medium">{displayName}</span>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-muted-foreground">
                  Vai trò
                </label>
                <div>
                  <Badge variant="outline" className="text-sm">
                    {roleName} ({roleCode})
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Trạng thái tài khoản */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Shield className="size-5" />
              Trạng thái tài khoản
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-muted-foreground">
                  Trạng thái hoạt động
                </label>
                <div>
                  <Badge variant={user.is_active ? "default" : "secondary"}>
                    {user.is_active ? (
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
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-muted-foreground">
                  Khóa tài khoản
                </label>
                <div>
                  <Badge variant={user.is_locked ? "destructive" : "outline"}>
                    {user.is_locked ? (
                      <>
                        <Lock className="mr-1 size-3" />
                        Đã khóa
                      </>
                    ) : (
                      <>
                        <Unlock className="mr-1 size-3" />
                        Mở khóa
                      </>
                    )}
                  </Badge>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-muted-foreground">
                  Xác thực 2FA
                </label>
                <div>
                  <Badge variant={user.twofa_enabled ? "default" : "outline"}>
                    {user.twofa_enabled ? (
                      <>
                        <Shield className="mr-1 size-3" />
                        Bật
                      </>
                    ) : (
                      <>
                        <Shield className="mr-1 size-3" />
                        Tắt
                      </>
                    )}
                  </Badge>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-muted-foreground">
                  Xác thực tài khoản
                </label>
                <div>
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
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Thông tin profile theo vai trò */}
          {user.landlord_profile && (
            <>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Thông tin Chủ nhà</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">
                      Tên hiển thị
                    </label>
                    <div className="font-medium">
                      {user.landlord_profile.display_name}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">
                      Trạng thái KYC
                    </label>
                    <div>
                      {(() => {
                        const statusMap: Record<
                          string,
                          {
                            label: string;
                            variant:
                              | "default"
                              | "secondary"
                              | "destructive"
                              | "outline";
                          }
                        > = {
                          approved: { label: "Đã duyệt", variant: "default" },
                          pending: {
                            label: "Chờ duyệt",
                            variant: "secondary",
                          },
                          rejected: {
                            label: "Từ chối",
                            variant: "destructive",
                          },
                        };
                        const statusInfo = statusMap[
                          user.landlord_profile.kyc_status
                        ] || {
                          label: user.landlord_profile.kyc_status,
                          variant: "outline" as const,
                        };
                        return (
                          <Badge variant={statusInfo.variant}>
                            {statusInfo.label}
                          </Badge>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              </div>
              <Separator />
            </>
          )}

          {user.tenant_profile && (
            <>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Thông tin Người thuê</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">
                      Họ và tên
                    </label>
                    <div className="font-medium">
                      {user.tenant_profile.full_name}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">
                      Ngày sinh
                    </label>
                    <div className="flex items-center gap-2">
                      <Calendar className="size-4 text-muted-foreground" />
                      <span className="font-medium">
                        {format(
                          new Date(user.tenant_profile.dob),
                          "dd/MM/yyyy"
                        )}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-muted-foreground">
                      Số CMND/CCCD
                    </label>
                    <div className="font-medium">
                      {user.tenant_profile.id_number}
                    </div>
                  </div>
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Thông tin ngày tháng */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Calendar className="size-5" />
              Thông tin ngày tháng
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-muted-foreground">
                  Ngày tạo
                </label>
                <div className="flex items-center gap-2">
                  <Calendar className="size-4 text-muted-foreground" />
                  <span className="font-medium">
                    {format(new Date(user.created_at), "dd/MM/yyyy HH:mm")}
                  </span>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-muted-foreground">
                  Ngày cập nhật
                </label>
                <div className="flex items-center gap-2">
                  <Calendar className="size-4 text-muted-foreground" />
                  <span className="font-medium">
                    {format(new Date(user.updated_at), "dd/MM/yyyy HH:mm")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
