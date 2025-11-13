import { http } from "@/lib/http";
import { CityAllResponse, CityListResponse, CityPayload } from "./types";

export const cityApi = {
  list: (
    page = 1,
    limit = 10,
    search = "",
    orderBy: string = "createdAt",
    orderDir: "asc" | "desc" = "desc"
  ) =>
    http.get<CityListResponse>(
      `/cities?page=${page}&limit=${limit}&search=${encodeURIComponent(
        search
      )}&orderBy=${orderBy}&orderDir=${orderDir}`,
      true
    ),

  all: () => http.get<CityAllResponse>(`/cities/all`, true),

  detail: (id: string) => http.get<CityListResponse>(`/cities/${id}`, true),

  create: (data: CityPayload) =>
    http.post<CityListResponse, CityPayload>(`/cities`, data, true),

  update: (id: string, data: CityPayload) =>
    http.put<CityListResponse, CityPayload>(`/cities/${id}`, data, true),

  delete: (id: string) =>
    http.delete<{ success: boolean }>(`/cities/${id}`, true),
};
