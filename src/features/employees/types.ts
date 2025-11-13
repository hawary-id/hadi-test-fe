import z from "zod";
import { createEmployeeSchema } from "./schema";

export type Employee = z.infer<typeof createEmployeeSchema> & {
  id: string;
  code: string;
  createdAt: string;
};

export interface EmployeeListResponse {
  success: boolean;
  data: {
    items: Employee[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface EmployeeAllResponse {
  success: boolean;
  data: Employee[];
}

export interface EmployeePayload {
  name: string;
}

export interface EmployeeResponse {
  success: boolean;
  data: Employee;
}
