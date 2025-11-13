import { http } from "@/lib/http";
import {
  ProvinceAllResponse,
  ProvinceListResponse,
  ProvincePayload,
} from "./types";

export const provinceApi = {
  list: (
    page = 1,
    limit = 10,
    search = "",
    orderBy: string = "createdAt",
    orderDir: "asc" | "desc" = "desc"
  ) =>
    http.get<ProvinceListResponse>(
      `/provinces?page=${page}&limit=${limit}&search=${encodeURIComponent(
        search
      )}&orderBy=${orderBy}&orderDir=${orderDir}`,
      true
    ),

  all: () => http.get<ProvinceAllResponse>(`/provinces/all`, true),

  detail: (id: string) =>
    http.get<ProvinceListResponse>(`/provinces/${id}`, true),

  create: (data: ProvincePayload) =>
    http.post<ProvinceListResponse, ProvincePayload>(`/provinces`, data, true),

  update: (id: string, data: ProvincePayload) =>
    http.put<ProvinceListResponse, ProvincePayload>(
      `/provinces/${id}`,
      data,
      true
    ),

  delete: (id: string) =>
    http.delete<{ success: boolean }>(`/provinces/${id}`, true),
};
