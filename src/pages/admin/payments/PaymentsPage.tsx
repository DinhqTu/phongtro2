import SitePageTitle from "@/components/site/site-page-title";
import { useToast } from "@/hooks/useToast";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADPRowActions } from "./table/adp-row-actions";
import { ADPView } from "./table/adp-view";
import type { IPayment } from "./types";
import { dbPayments } from "@/lib/dbPayments";

const PaymentsPage = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const toast = useToast();

  // Query params state
  const [queryParams, setQueryParams] = useState({
    page: 0,
    size: 10,
    sort: "created_at",
    direction: "DESC" as "ASC" | "DESC",
  });

  // For now, use mock data from dbPayments
  // TODO: Replace with API call when backend is ready
  const payments: IPayment[] = dbPayments;

  // Hàm xử lý xem payment
  const handleViewPayment = (paymentId: string) => {
    navigate(`./${paymentId}`);
  };

  // Hàm xử lý cập nhật payment
  const handleUpdatePayment = (id: string) => {
    navigate(`./${id}/update`);
  };

  // Hàm xử lý xóa payment
  const handleDeletePayment = (id: string) => {
    // TODO: Implement delete API
    // toast.promise(deletePayment({ id }), {
    //   loading: "Đang xóa thanh toán...",
    //   success: (data: IPayment) => {
    //     queryClient.invalidateQueries({ queryKey: paymentKeys.list(queryParams) });
    //     return `Đã xóa thanh toán "${data?.payment_id}" thành công`;
    //   },
    //   error: (err: Error) => err.message ?? "Xóa thanh toán thất bại",
    // });
  };

  const handleCreate = () => {
    navigate("./create");
  };

  return (
    <div>
      <div className="container mx-auto">
        <SitePageTitle
          title="Lịch sử thanh toán"
          subTitle="Quản lý tập trung các giao dịch thanh toán"
          onCreate={handleCreate}
          hidePrint={true}
          hideImport={true}
        />

        <ADPView
          data={payments}
          actions={(row) => (
            <ADPRowActions
              row={row}
              onView={handleViewPayment}
              onUpdate={handleUpdatePayment}
              onDelete={handleDeletePayment}
            />
          )}
        />
      </div>
    </div>
  );
};

export default PaymentsPage;

