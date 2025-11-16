import SitePageTitle from "@/components/site/site-page-title";
import { useToast } from "@/hooks/useToast";
import { dbListings, type IListing } from "@/lib/dbListings";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADLRowActions } from "./table/adl-row-actions";
import { ADLView } from "./table/adl-view";

const ADListing = () => {
  const queryClient = useQueryClient();
  const [listings, setListings] = useState<IListing[]>(dbListings);
  const toast = useToast();
  const navigate = useNavigate();
  // const listings = dbListings;
  // Hàm xử lý xem dự án
  const handleViewListing = (id: string) => {
    // router.push(
    //   generateSiteUrl({ baseUrl: "admin/listings", slug: project.id })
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
    //     setListings(listings.filter((p) => p.id !== projectId));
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
          title="Mục đăng tin"
          subTitle="Quản lý tập trung các bài đăng"
          onCreate={handleCreate}
          // onExport={handleExport}
          hidePrint={true}
          hideImport={true}
        />

        <ADLView
          data={listings}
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

export default ADListing;
