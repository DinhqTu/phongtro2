import SitePageTitle from "@/components/site/site-page-title";
import { useToast } from "@/hooks/useToast";
import { dbProperties, type IProperty } from "@/lib/dbProperties";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADLRowActions } from "./table/adp-row-actions";
import { ADPView } from "./table/adp-view";

const ADProperty = () => {
  const queryClient = useQueryClient();
  const [units, setUnits] = useState<IProperty[]>(dbProperties);
  const navigate = useNavigate();
  const toast = useToast();
  // const units = dbListings;
  // Hàm xử lý xem dự án
  const handleViewListing = (unit: string) => {
    // router.push(
    //   generateSiteUrl({ baseUrl: "admin/units", slug: project.id })
    // );
  };

  // Hàm xử lý cập nhật dự án
  const handleUpdateListing = (id: string) => {
    navigate(`./${id}/cap-nhat`);
  };

  // Hàm xử lý xóa dự án
  const handleDeleteListing = (id: string) => {
    // toast.promise(deleteP({ id: projectId }), {
    //   loading: "Đang xóa dự án...",
    //   success: (data: IProjectDetails) => {
    //     setUnits(units.filter((p) => p.id !== projectId));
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
          title="Mục phòng chi tiết"
          subTitle="Quản lý tập trung các phòng con"
          onCreate={handleCreate}
          // onExport={handleExport}
          hidePrint={true}
          hideImport={true}
        />

        <ADPView
          data={units}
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

export default ADProperty;
