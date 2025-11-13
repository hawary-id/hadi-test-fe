import { http } from "@/lib/http";
import {
  CountryAllResponse,
  CountryListResponse,
  CountryPayload,
} from "./types";

export const countryApi = {
  list: (
    page = 1,
    limit = 10,
    search = "",
    orderBy: string = "createdAt",
    orderDir: "asc" | "desc" = "desc"
  ) =>
    http.get<CountryListResponse>(
      `/countries?page=${page}&limit=${limit}&search=${encodeURIComponent(
        search
      )}&orderBy=${orderBy}&orderDir=${orderDir}`,
      true
    ),

  all: () => http.get<CountryAllResponse>(`/countries/all`, true),

  detail: (id: string) =>
    http.get<CountryListResponse>(`/countries/${id}`, true),

  create: (data: CountryPayload) =>
    http.post<CountryListResponse, CountryPayload>(`/countries`, data, true),

  update: (id: string, data: CountryPayload) =>
    http.put<CountryListResponse, CountryPayload>(
      `/countries/${id}`,
      data,
      true
    ),

  delete: (id: string) =>
    http.delete<{ success: boolean }>(`/countries/${id}`, true),
};
