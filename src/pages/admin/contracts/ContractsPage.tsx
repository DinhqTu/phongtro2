import SitePageTitle from "@/components/site/site-page-title";
import { useToast } from "@/hooks/useToast";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADLRowActions } from "./table/adp-row-actions";
import { ADPView } from "./table/adp-view";
import type { IContract } from "./types";
import { dbContracts } from "@/lib/dbContracts";

const ContractsPage = () => {
  const queryClient = useQueryClient();
  const [contracts, setContracts] = useState<IContract[]>(dbContracts);
  const navigate = useNavigate();
  const toast = useToast();

  // Hàm xử lý xem contract
  const handleViewContract = (contractId: string) => {
    navigate(`./${contractId}`);
  };

  // Hàm xử lý cập nhật contract
  const handleUpdateContract = (id: string) => {
    navigate(`./${id}/update`);
  };

  // Hàm xử lý xóa contract
  const handleDeleteContract = (id: string) => {
    // toast.promise(deleteContract({ id }), {
    //   loading: "Đang xóa contract...",
    //   success: (data: IContract) => {
    //     setContracts(contracts.filter((c) => c.id !== id));
    //     return `Đã xóa contract thành công`;
    //   },
    //   error: (err: Error) => err.message ?? "Xóa contract thất bại",
    // });
    setContracts(contracts.filter((c) => c.id !== id));
    toast.success("Đã xóa hợp đồng thành công");
  };

  return (
    <div>
      <div className="container mx-auto">
        <SitePageTitle
          title="Quản lý hợp đồng"
          subTitle="Quản lý tập trung các hợp đồng thuê phòng"
          hideCreate={true}
          hidePrint={true}
          hideImport={true}
        />

        <ADPView
          data={contracts}
          actions={(row) => (
            <ADLRowActions
              row={row}
              onView={handleViewContract}
              onUpdate={handleUpdateContract}
              onDelete={handleDeleteContract}
            />
          )}
        />
      </div>
    </div>
  );
};

export default ContractsPage;

