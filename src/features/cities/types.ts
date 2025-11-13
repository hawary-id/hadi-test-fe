import z from "zod";
import { createCitySchema } from "./schema";

export type City = z.infer<typeof createCitySchema> & {
  id: string;
  createdAt: string;
};

export interface CityListResponse {
  success: boolean;
  data: {
    items: City[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CityAllResponse {
  success: boolean;
  data: City[];
}

export interface CityPayload {
  name: string;
}
