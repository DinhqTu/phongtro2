import ListingCard from "@/components/common/listing/ListingCard";
import type { IListing } from "@/lib/dbListings";
// import { OwnerCard } from "@/src/components/common/owner/owner-card";
import type { Table } from "@tanstack/react-table";
import React from "react";

interface ADOViewGridProps {
  table: Table<IListing>;
  actions?: (row: IListing) => React.ReactNode;
}

export function ADOViewGrid({ table, actions }: ADOViewGridProps) {
  const rows = table.getRowModel().rows;

  if (!rows || rows.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border border-dashed">
        Không tìm thấy &ldquo;Báo cáo&rdquo; phù hợp với tìm kiếm.
      </div>
    );
  }

  // const [viewPartner, setViewPartner] = useState<IListing | null>(null);
  // const handleViewPartner = (partner: IListing) => {
  //   setViewPartner(partner);
  // };

  return (
    <div className="grid grid-cols-1 gap-4 p-3 sm:grid-cols-2 md:grid-cols-3">
      {rows.map((row) => {
        const partner = row.original;
        return (
          <ListingCard
          // key={partner.id}
          // partner={partner}
          // className="rounded-lg"
          // actions={actions}
          // onClick={() => handleViewPartner(partner)}
          />
        );
      })}

      {/* Dialog xem chi tiết đối tác */}
      {/* {viewPartner && (
        <OwnerDetailsDialog
          partner={viewPartner}
          open={!!viewPartner}
          onOpenChange={(open) => !open && setViewPartner(null)}
        />
      )} */}
    </div>
  );
}
