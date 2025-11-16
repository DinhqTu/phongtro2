import SitePageTitle from "@/components/site/site-page-title";
import { useToast } from "@/hooks/useToast";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADLRowActions } from "./table/adp-row-actions";
import { ADPView } from "./table/adp-view";
import type { IListing } from "./types";
import { useListings } from "@/hooks/useListing";

const ListingsPage = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const toast = useToast();

  // Query params state
  const [queryParams, setQueryParams] = useState({
    page: 0,
    size: 10,
    sort: "createdAt",
    direction: "DESC" as "ASC" | "DESC",
  });

  // Fetch listings from API
  const { data: listingsResponse, isLoading, error } = useListings(queryParams);

  // Extract listings from response
  // listingsResponse is ListingsResponse, which has content array
  const listings: IListing[] = listingsResponse?.content ?? [];

  // Hàm xử lý xem listing
  const handleViewListing = (listingId: number) => {
    navigate(`./${listingId}`);
  };

  // Hàm xử lý cập nhật listing
  const handleUpdateListing = (id: number) => {
    navigate(`./${id}/update`);
  };

  // Hàm xử lý xóa listing
  const handleDeleteListing = (id: number) => {
    // TODO: Implement delete API
    // toast.promise(deleteListing({ id }), {
    //   loading: "Đang xóa listing...",
    //   success: (data: IListing) => {
    //     queryClient.invalidateQueries({ queryKey: listingKeys.list(queryParams) });
    //     return `Đã xóa listing "${data?.title}" thành công`;
    //   },
    //   error: (err: Error) => err.message ?? "Xóa listing thất bại",
    // });
  };

  const handleCreate = () => {
    navigate("./create");
  };

  // Show loading or error states if needed
  if (error) {
    console.log("🚀 ~ ListingsPage ~ error:", error);
    if (error.status === 403) {
      return toast.error("Bạn không có quyền truy cập trang này");
    }
    toast.error("Có lỗi xảy ra khi tải danh sách bài đăng");
  }

  return (
    <div>
      <div className="container mx-auto">
        <SitePageTitle
          title="Mục bài đăng"
          subTitle="Quản lý tập trung các bài đăng"
          onCreate={handleCreate}
          hidePrint={true}
          hideImport={true}
        />

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <p>Đang tải danh sách bài đăng...</p>
          </div>
        ) : (
          <ADPView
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
        )}
      </div>
    </div>
  );
};

export default ListingsPage;
