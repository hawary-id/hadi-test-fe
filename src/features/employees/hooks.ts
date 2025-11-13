import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { employeeApi } from "./api";
import { useRouter } from "next/navigation";
import { EmployeePayload } from "./types";
import { toast } from "sonner";

export function useAllEmployees() {
  return useQuery({
    queryKey: ["employees"],
    queryFn: () => employeeApi.all(),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: false,
  });
}

export function useEmployees(
  page = 1,
  limit = 10,
  search = "",
  orderBy: string = "createdAt",
  orderDir: "asc" | "desc" = "desc"
) {
  return useQuery({
    queryKey: ["employees", page, limit, search, orderBy, orderDir],
    queryFn: () => employeeApi.list(page, limit, search, orderBy, orderDir),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: false,
  });
}

export function useCreateEmployee() {
  const router = useRouter();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: EmployeePayload) => employeeApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["employees"] });
      toast.success("Berhasil Disimpan");
      router.push("/employees");
    },
    onError: (err: unknown) => {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan";
      toast.error(message);
    },
  });
}

export function useGetEmployeeById(id: string) {
  return useQuery({
    queryKey: ["employee-detail", id],
    queryFn: () => employeeApi.detail(id),
    enabled: !!id,
  });
}

export function useUpdateEmployee(id: string) {
  const router = useRouter();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: EmployeePayload) => employeeApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["employees"] });
      qc.invalidateQueries({ queryKey: ["employee-detail", id] });
      toast.success("Berhasil Disimpan");
      router.push("/employees");
    },
    onError: (err: unknown) => {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan";
      toast.error(message);
    },
  });
}

export function useDeleteEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => employeeApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}
