import { DataTableActionCell } from "@/components/ui/shared/DatatableActionCell";
import { DataTableColumnHeader } from "@/components/ui/shared/DataTableColumnHeader";
import { ColumnDef } from "@tanstack/react-table";
import { useDeleteCompany } from "../hooks";
import { Company } from "../types";

export const CompanyColumns = (
  onServerSort?: (field: string, dir: "asc" | "desc") => void
): ColumnDef<Company>[] => [
  {
    accessorKey: "code",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Company Code"
        onServerSort={onServerSort}
      />
    ),
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title="Company Name"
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
          editUrl={`/companies/${item.id}`}
          useDeleteHook={useDeleteCompany}
        />
      );
    },
  },
];
