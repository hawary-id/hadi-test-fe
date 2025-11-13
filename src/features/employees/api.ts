import { http } from "@/lib/http";
import {
  EmployeeAllResponse,
  EmployeeListResponse,
  EmployeePayload,
  EmployeeResponse,
} from "./types";

export const employeeApi = {
  list: (
    page = 1,
    limit = 10,
    search = "",
    orderBy: string = "createdAt",
    orderDir: "asc" | "desc" = "desc"
  ) =>
    http.get<EmployeeListResponse>(
      `/employees?page=${page}&limit=${limit}&search=${encodeURIComponent(
        search
      )}&orderBy=${orderBy}&orderDir=${orderDir}`,
      true
    ),

  all: () => http.get<EmployeeAllResponse>(`/employees/all`, true),

  detail: (id: string) => http.get<EmployeeResponse>(`/employees/${id}`, true),

  create: (data: EmployeePayload) =>
    http.post<EmployeeListResponse, EmployeePayload>(`/employees`, data, true),

  update: (id: string, data: EmployeePayload) =>
    http.patch<EmployeeListResponse, EmployeePayload>(
      `/employees/${id}`,
      data,
      true
    ),

  delete: (id: string) =>
    http.delete<{ success: boolean }>(`/employees/${id}`, true),
};
