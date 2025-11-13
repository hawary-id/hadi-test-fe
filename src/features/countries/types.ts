import z from "zod";
import { createCountrySchema } from "./schema";

export type Country = z.infer<typeof createCountrySchema> & {
  id: string;
  createdAt: string;
};

export interface CountryListResponse {
  success: boolean;
  data: {
    items: Country[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CountryAllResponse {
  success: boolean;
  data: Country[];
}

export interface CountryPayload {
  name: string;
}
