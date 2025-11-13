import z from "zod";

export const createEmployeeSchema = z.object({
  name: z.string().min(1, "Employee name is required"),
});
