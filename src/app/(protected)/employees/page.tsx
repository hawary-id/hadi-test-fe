"use client";

import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/shared/DataTable";
import { Skeleton } from "@/components/ui/skeleton";
import { EmployeeColumns } from "@/features/employees/components/EmployeeColumns";
import { useEmployees } from "@/features/employees/hooks";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function EmployeePage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [orderBy, setOrderBy] = useState("createdAt");
  const [orderDir, setOrderDir] = useState<"asc" | "desc">("desc");

  const { data, isLoading } = useEmployees(page, 10, search, orderBy, orderDir);

  if (isLoading) {
    return <Skeleton className="h-8 w-full" />;
  }

  const items = data?.data?.items ?? [];
  const totalPages = data?.data?.totalPages ?? 1;

  return (
    <>
      <Button asChild>
        <Link href="/employees/create">
          <Plus />
          Add New
        </Link>
      </Button>
      <DataTable
        columns={EmployeeColumns((field, dir) => {
          setOrderBy(field);
          setOrderDir(dir);
          setPage(1);
        })}
        data={items}
        totalPages={totalPages}
        page={page}
        onPageChange={setPage}
        onSearchChange={setSearch}
      />
    </>
  );
}
