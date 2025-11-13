import z from "zod";
import { createPositionSchema } from "./schema";

export type Position = z.infer<typeof createPositionSchema> & {
  id: string;
  createdAt: string;
};

export interface PositionListResponse {
  success: boolean;
  data: {
    items: Position[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PositionAllResponse {
  success: boolean;
  data: Position[];
}

export interface PositionPayload {
  name: string;
}
