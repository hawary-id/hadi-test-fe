import z from "zod";
import { createCompanySchema } from "./schema";

export type Company = z.infer<typeof createCompanySchema> & {
  id: string;
  code: string;
  createdAt: string;
};

export interface CompanyListResponse {
  success: boolean;
  data: {
    items: Company[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CompanyAllResponse {
  success: boolean;
  data: Company[];
}

export interface CompanyResponse {
  success: boolean;
  data: Company;
}

export interface CompanyPayload {
  name: string;
}
