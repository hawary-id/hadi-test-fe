import { DataTableActionCell } from "@/components/ui/shared/DatatableActionCell";
import { DataTableColumnHeader } from "@/components/ui/shared/DataTableColumnHeader";
import { ColumnDef } from "@tanstack/react-table";
import { useDeleteEmployee } from "../hooks";
import { Employee } from "../types";

export const EmployeeColumns = (
  onServerSort?: (field: string, dir: "asc" | "desc") => void
): ColumnDef<Employee>[] => [
  {
    accessorKey: "code",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Employee Code"
        onServerSort={onServerSort}
      />
    ),
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Employee Name"
        onServerSort={onServerSort}
      />
    ),
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Created At"
        onServerSort={onServerSort}
      />
    ),
    cell: ({ getValue }) =>
      new Date(getValue() as string).toLocaleDateString("id-ID"),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const item = row.original;

      return (
        <DataTableActionCell
          id={item.id}
          label={item.name}
          editUrl={`/employees/${item.id}`}
          useDeleteHook={useDeleteEmployee}
        />
      );
    },
  },
];
