import SitePageTitle from "@/components/site/site-page-title";
import { useToast } from "@/hooks/useToast";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADPRowActions } from "./table/adp-row-actions";
import { ADPView } from "./table/adp-view";
import type { IPricingPlan } from "./types";
import { dbPricingPlans } from "@/lib/dbPricingPlans";

const PricingPlansPage = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const toast = useToast();

  // Query params state
  const [queryParams, setQueryParams] = useState({
    page: 0,
    size: 10,
    sort: "planId",
    direction: "ASC" as "ASC" | "DESC",
  });

  // For now, use mock data from dbPricingPlans
  // TODO: Replace with API call when backend is ready
  const pricingPlans: IPricingPlan[] = dbPricingPlans;

  // Hàm xử lý xem pricing plan
  const handleViewPricingPlan = (planId: string) => {
    navigate(`./${planId}`);
  };

  // Hàm xử lý cập nhật pricing plan
  const handleUpdatePricingPlan = (id: string) => {
    navigate(`./${id}/update`);
  };

  // Hàm xử lý xóa pricing plan
  const handleDeletePricingPlan = (id: string) => {
    // TODO: Implement delete API
    // toast.promise(deletePricingPlan({ id }), {
    //   loading: "Đang xóa gói dịch vụ...",
    //   success: (data: IPricingPlan) => {
    //     queryClient.invalidateQueries({ queryKey: pricingPlanKeys.list(queryParams) });
    //     return `Đã xóa gói dịch vụ "${data?.planName}" thành công`;
    //   },
    //   error: (err: Error) => err.message ?? "Xóa gói dịch vụ thất bại",
    // });
  };

  const handleCreate = () => {
    navigate("./create");
  };

  return (
    <div>
      <div className="container mx-auto">
        <SitePageTitle
          title="Bảng giá dịch vụ"
          subTitle="Quản lý tập trung các gói dịch vụ và bảng giá"
          onCreate={handleCreate}
          hidePrint={true}
          hideImport={true}
        />

        <ADPView
          data={pricingPlans}
          actions={(row) => (
            <ADPRowActions
              row={row}
              onView={handleViewPricingPlan}
              onUpdate={handleUpdatePricingPlan}
              onDelete={handleDeletePricingPlan}
            />
          )}
        />
      </div>
    </div>
  );
};

export default PricingPlansPage;
