"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { companyApi } from "./api";
import { CompanyPayload } from "./types";

import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function useAllCompanies() {
  return useQuery({
    queryKey: ["companies"],
    queryFn: () => companyApi.all(),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: false,
  });
}

export function useCompanies(
  page = 1,
  limit = 10,
  search = "",
  orderBy: string = "createdAt",
  orderDir: "asc" | "desc" = "desc"
) {
  return useQuery({
    queryKey: ["companies", page, limit, search, orderBy, orderDir],
    queryFn: () => companyApi.list(page, limit, search, orderBy, orderDir),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: false,
  });
}

export function useCreateCompany() {
  const router = useRouter();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CompanyPayload) => companyApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["companies"] });
      toast.success("Berhasil Disimpan");
      router.push("/companies");
    },
    onError: (err: unknown) => {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan";
      toast.error(message);
    },
  });
}

export function useGetCompanyById(id: string) {
  return useQuery({
    queryKey: ["company-detail", id],
    queryFn: () => companyApi.detail(id),
    enabled: !!id,
  });
}

export function useUpdateCompany(id: string) {
  const router = useRouter();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CompanyPayload) => companyApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["companies"] });
      qc.invalidateQueries({ queryKey: ["company-detail", id] });
      toast.success("Berhasil Disimpan");
      router.push("/companies");
    },
    onError: (err: unknown) => {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan";
      toast.error(message);
    },
  });
}

export function useDeleteCompany() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => companyApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["companies"] });
    },
  });
}
