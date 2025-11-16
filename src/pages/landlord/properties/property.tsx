import SitePageTitle from "@/components/site/site-page-title";
import { useProperties } from "@/hooks/useProperties";
import { useToast } from "@/hooks/useToast";
import { type IProperty } from "@/lib/dbProperties";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADLRowActions } from "./table/adp-row-actions";
import { ADPView } from "./table/adp-view";

const ADProperty = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useProperties({});
  const [properties, setProperties] = useState<IProperty[]>([]); // khởi tạo rỗng

  // Đồng bộ state khi data thay đổi
  useEffect(() => {
    console.log("first", data?.content);
    const properties = data?.content;
    if (properties) {
      setProperties(properties);
    }
  }, [data]);
  const navigate = useNavigate();
  const toast = useToast();
  // const properties = dbListings;
  // Hàm xử lý xem dự án
  const handleViewListing = (listing: string) => {
    // router.push(
    //   generateSiteUrl({ baseUrl: "admin/properties", slug: project.id })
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
    //     setProperties(properties.filter((p) => p.id !== projectId));
    //     return `Đã xóa dự án "${data?.name}" thành công`;
    //   },
    //   error: (err: Error) => err.message ?? "Xóa dự án thất bại",
    // });
  };
  const handleCreate = () => {
    navigate("./tao-moi");
  };
  return (
    <div>
      <div className="container mx-auto">
        <SitePageTitle
          title="Mục phòng"
          subTitle="Quản lý tập trung các phòng"
          onCreate={handleCreate}
          // onExport={handleExport}
          hidePrint={true}
          hideImport={true}
        />

        <ADPView
          data={properties}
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
