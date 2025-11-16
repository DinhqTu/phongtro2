import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { IAppointment } from "@/lib/dbAppointments";
import { flexRender, type Table as TableTanstack } from "@tanstack/react-table";

interface ADPViewListProps {
  table: TableTanstack<IAppointment>;
}

export function ADPViewList({ table }: ADPViewListProps) {
  if (!table) {
    return (
      <div className="flex size-full items-center justify-center">
        Đang tải dữ liệu &ldquo;Đối Tác&rdquo;...
      </div>
    );
  }

  const rowModel = table.getRowModel();

  if (!rowModel || rowModel.rows.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg">
        Không tìm thấy &ldquo;Báo cáo&rdquo; phù hợp với tìm kiếm.
      </div>
    );
  }

  return (
    <div className="w-full max-h-[600px] overflow-auto rounded-lg">
      <Table className="w-full">
        <TableHeader className="bg-secondary sticky top-0 z-10">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              data-state={row.getIsSelected() && "selected"}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
