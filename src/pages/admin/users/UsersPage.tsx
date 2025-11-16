import SitePageTitle from "@/components/site/site-page-title";
import { useToast } from "@/hooks/useToast";
import { dbUsers, type IUser } from "@/lib/dbUser";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADLRowActions } from "./table/adp-row-actions";
import { ADPView } from "./table/adp-view";
import { UserProfileDialog } from "./UserProfileDialog";

const UsersPage = () => {
  const queryClient = useQueryClient();
  const [users, setUsers] = useState<IUser[]>(dbUsers);
  const navigate = useNavigate();
  const toast = useToast();
  const [selectedUser, setSelectedUser] = useState<IUser | null>(null);
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false);

  // Hàm xử lý xem người dùng
  const handleViewUser = (user: IUser) => {
    setSelectedUser(user);
    setIsProfileDialogOpen(true);
  };

  // Hàm xử lý cập nhật người dùng
  const handleUpdateUser = (id: string) => {
    navigate(`./${id}/update`);
  };

  // Hàm xử lý xóa người dùng
  const handleDeleteUser = (id: string) => {
    // toast.promise(deleteUser({ id }), {
    //   loading: "Đang xóa người dùng...",
    //   success: (data: IUser) => {
    //     setUsers(users.filter((u) => u.id !== id));
    //     return `Đã xóa người dùng "${data?.email}" thành công`;
    //   },
    //   error: (err: Error) => err.message ?? "Xóa người dùng thất bại",
    // });
  };

  const handleCreate = () => {
    navigate("./create");
  };

  return (
    <div>
      <div className="container mx-auto">
        <SitePageTitle
          title="Mục người dùng"
          subTitle="Quản lý tập trung các người dùng"
          onCreate={handleCreate}
          hidePrint={true}
          hideImport={true}
        />

        <ADPView
          data={users}
          actions={(row) => (
            <ADLRowActions
              row={row}
              onView={handleViewUser}
              onUpdate={handleUpdateUser}
              onDelete={handleDeleteUser}
            />
          )}
        />
      </div>

      {/* User Profile Dialog */}
      <UserProfileDialog
        open={isProfileDialogOpen}
        onOpenChange={setIsProfileDialogOpen}
        user={selectedUser}
      />
    </div>
  );
};

export default UsersPage;
