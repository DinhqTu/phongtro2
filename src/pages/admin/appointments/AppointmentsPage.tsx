import SitePageTitle from "@/components/site/site-page-title";
import { useToast } from "@/hooks/useToast";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADLRowActions } from "./table/adp-row-actions";
import { ADPView } from "./table/adp-view";
import { dbAppointments, type IAppointment } from "@/lib/dbAppointments";

const AppointmentsPage = () => {
  const queryClient = useQueryClient();
  const [appointments, setAppointments] =
    useState<IAppointment[]>(dbAppointments);
  const navigate = useNavigate();
  const toast = useToast();

  // Hàm xử lý xem appointment
  const handleViewAppointment = (appointmentId: string) => {
    navigate(`./${appointmentId}`);
  };

  // Hàm xử lý cập nhật appointment
  const handleUpdateAppointment = (id: string) => {
    navigate(`./${id}/update`);
  };

  // Hàm xử lý xóa appointment
  const handleDeleteAppointment = (id: string) => {
    // toast.promise(deleteAppointment({ id }), {
    //   loading: "Đang xóa appointment...",
    //   success: (data: IAppointment) => {
    //     setAppointments(appointments.filter((a) => a.id !== id));
    //     return `Đã xóa appointment thành công`;
    //   },
    //   error: (err: Error) => err.message ?? "Xóa appointment thất bại",
    // });
    setAppointments(appointments.filter((a) => a.id !== id));
    toast.success("Đã xóa appointment thành công");
  };

  return (
    <div>
      <div className="container mx-auto">
        <SitePageTitle
          title="Quản lý cuộc hẹn"
          subTitle="Quản lý tập trung các cuộc hẹn xem phòng"
          hideCreate={true}
          hidePrint={true}
          hideImport={true}
        />

        <ADPView
          data={appointments}
          actions={(row) => (
            <ADLRowActions
              row={row}
              onView={handleViewAppointment}
              onUpdate={handleUpdateAppointment}
              onDelete={handleDeleteAppointment}
            />
          )}
        />
      </div>
    </div>
  );
};

export default AppointmentsPage;
