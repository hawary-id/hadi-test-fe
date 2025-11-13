import { http } from "@/lib/http";
import {
  PositionAllResponse,
  PositionListResponse,
  PositionPayload,
} from "./types";

export const PositionApi = {
  list: (
    page = 1,
    limit = 10,
    search = "",
    orderBy: string = "createdAt",
    orderDir: "asc" | "desc" = "desc"
  ) =>
    http.get<PositionListResponse>(
      `/positions?page=${page}&limit=${limit}&search=${encodeURIComponent(
        search
      )}&orderBy=${orderBy}&orderDir=${orderDir}`,
      true
    ),

  all: () => http.get<PositionAllResponse>(`/positions/all`, true),

  detail: (id: string) =>
    http.get<PositionListResponse>(`/positions/${id}`, true),

  create: (data: PositionPayload) =>
    http.post<PositionListResponse, PositionPayload>(`/positions`, data, true),

  update: (id: string, data: PositionPayload) =>
    http.put<PositionListResponse, PositionPayload>(
      `/positions/${id}`,
      data,
      true
    ),

  delete: (id: string) =>
    http.delete<{ success: boolean }>(`/positions/${id}`, true),
};
