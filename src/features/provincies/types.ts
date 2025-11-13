import z from "zod";
import { createProvinceSchema } from "./schema";

export type Province = z.infer<typeof createProvinceSchema> & {
  id: string;
  createdAt: string;
};

export interface ProvinceListResponse {
  success: boolean;
  data: {
    items: Province[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ProvinceAllResponse {
  success: boolean;
  data: Province[];
}

export interface ProvincePayload {
  name: string;
}
