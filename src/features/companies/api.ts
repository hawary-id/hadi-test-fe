import { http } from "@/lib/http";
import {
  Company,
  CompanyAllResponse,
  CompanyListResponse,
  CompanyPayload,
} from "./types";

export const companyApi = {
  list: (
    page = 1,
    limit = 10,
    search = "",
    orderBy: string = "createdAt",
    orderDir: "asc" | "desc" = "desc"
  ) =>
    http.get<CompanyListResponse>(
      `/companies?page=${page}&limit=${limit}&search=${encodeURIComponent(
        search
      )}&orderBy=${orderBy}&orderDir=${orderDir}`,
      true
    ),

  all: () => http.get<CompanyAllResponse>(`/companies/all`, true),

  detail: (id: string) =>
    http.get<CompanyListResponse>(`/companies/${id}`, true),

  create: (data: CompanyPayload) =>
    http.post<CompanyListResponse, CompanyPayload>(`/companies`, data, true),

  update: (id: string, data: CompanyPayload) =>
    http.put<CompanyListResponse, CompanyPayload>(
      `/companies/${id}`,
      data,
      true
    ),

  delete: (id: string) =>
    http.delete<{ success: boolean }>(`/companies/${id}`, true),
};
