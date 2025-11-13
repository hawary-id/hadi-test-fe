import z from "zod";

export const createCompanySchema = z.object({
  code: z.string().min(1, "Company code is required"),
  name: z.string().min(1, "Company name is required"),
});
