"use client";
import {
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { Handshake, Loader } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import EmptyData from "@/components/common/empty-data";
import LoadingCard from "@/components/common/loading-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSidebar } from "@/components/ui/sidebar";
import { useWindowSize } from "@/hooks/use-window-size";
import type { IAppointment } from "@/lib/dbAppointments";
import { columns } from "./adp-columns";
import { ADPPagination } from "./adp-pagination";
import { ADPToolbar } from "./adp-toolbar";
import { ADPViewList } from "./adp-view-list";

interface ADPViewProps {
  data: IAppointment[];
  actions?: (row: IAppointment) => React.ReactNode;
}

export function ADPView({ data, actions }: ADPViewProps) {
  const [sorting, setSorting] = useState<SortingState>([
    { id: "createdAt", desc: true },
  ]);
  const [rowSelection, setRowSelection] = useState({});
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    title: true,
    description: false,
    listed_price: true,
    is_public: false,
    status: true,
    created_at: true,
    category: true,
  });
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [height, setHeight] = useState("calc(100dvh - 336px)");
  const { state } = useSidebar();
  const [tableInitialized, setTableInitialized] = useState(false);
  const { width: winWidth } = useWindowSize();

  const calculateHeight = useCallback(() => {
    const headerHeight = state === "collapsed" ? 48 : 64;
    return `calc(100dvh - ${headerHeight}px - 155px - 32px)`;
  }, [state]);

  useEffect(() => {
    setHeight(calculateHeight());
  }, [calculateHeight, state]);

  useEffect(() => {
    const heightTable = winWidth < 1000 ? 195 : 155;
    const headerHeight = state === "collapsed" ? 48 : 64;
    setHeight(`calc(100dvh - ${headerHeight}px - ${heightTable}px - 32px)`);
  }, [winWidth]);

  const tableColumns: ColumnDef<IAppointment>[] = actions
    ? [
        ...columns,
        {
          id: "actions",
          cell: ({ row }) => (
            <div className="flex justify-end">{actions(row.original)}</div>
          ),
        },
      ]
    : columns;

  const table = useReactTable({
    data,
    columns: tableColumns,
    state: { sorting, columnFilters, columnVisibility, rowSelection },
    initialState: { pagination: { pageSize: 20 } },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  // Đảm bảo bảng được khởi tạo đúng cách trước khi hiển thị bất kỳ thành phần nào sử dụng nó
  useEffect(() => {
    setTableInitialized(true);
  }, []);

  if (!tableInitialized) {
    return <LoadingCard Icon={Loader} title="Đang tải danh sách báo cáo..." />;
  }

  return (
    <div className="w-full space-y-4">
      {data.length > 0 ? (
        <ADPToolbar
          table={table}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
      ) : null}
      {data.length > 0 ? (
        <div className="space-y-2">
          <ScrollArea
            className={viewMode === "table" ? "rounded-md border" : undefined}
            style={{ height }}
          >
            <ADPViewList table={table} />
          </ScrollArea>
          <ADPPagination table={table} viewmode={viewMode} />
        </div>
      ) : (
        <EmptyData
          Icon={Handshake}
          title="Chưa có bài đăng!"
          description="Danh sách bài đăng của bạn đang trống. Hãy tạo các bài đăng khi cần thiết."
        />
      )}
    </div>
  );
}
