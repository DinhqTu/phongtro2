import SitePageTitle from "@/components/site/site-page-title";
import { useToast } from "@/hooks/useToast";
import { dbAppointments, type IAppointment } from "@/lib/dbAppointments";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADLRowActions } from "./table/adp-row-actions";
import { ADPView } from "./table/adp-view";

const ADAppointment = () => {
  const queryClient = useQueryClient();
  const [appointment, setAppointments] =
    useState<IAppointment[]>(dbAppointments);
  const navigate = useNavigate();
  const toast = useToast();
  // const appointment = dbListings;
  // Hàm xử lý xem dự án
  const handleViewListing = (appointment: string) => {
    // router.push(
    //   generateSiteUrl({ baseUrl: "admin/appointment", slug: project.id })
    // );
  };

  // Hàm xử lý cập nhật dự án
  const handleUpdateListing = (id: string) => {
    navigate(`./${id}/update`);
  };

  // Hàm xử lý xóa dự án
  const handleDeleteListing = (id: string) => {
    // toast.promise(deleteP({ id: projectId }), {
    //   loading: "Đang xóa dự án...",
    //   success: (data: IProjectDetails) => {
    //     setAppointments(appointment.filter((p) => p.id !== projectId));
    //     return `Đã xóa dự án "${data?.name}" thành công`;
    //   },
    //   error: (err: Error) => err.message ?? "Xóa dự án thất bại",
    // });
  };
  const handleCreate = () => {
    navigate("./create");
  };
  return (
    <div>
      <div className="container mx-auto">
        <SitePageTitle
          title="Mục hợp đồng"
          subTitle="Quản lý tập trung các hợp đồng"
          onCreate={handleCreate}
          // onExport={handleExport}
          hidePrint={true}
          hideImport={true}
        />

        <ADPView
          data={appointment}
          actions={(row) => (
            <ADLRowActions
              row={row}
              onView={handleViewListing}
              onUpdate={handleUpdateListing}
              onDelete={handleDeleteListing}
            />
          )}
        />
      </div>
    </div>
  );
};

export default ADAppointment;
