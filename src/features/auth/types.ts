import z from "zod";
import { loginSchema, registerFormSchema } from "./schema";

export type LoginResponse = {
  success: boolean;
  data: {
    access_token: string;
  };
};

export type RegisterResponse = {
  success: boolean;
  data: {
    id: string;
    name: string;
    email: string;
  };
};

export type LoginInput = z.infer<typeof loginSchema>;

export const registerPayloadSchema = registerFormSchema.transform((data) => {
  const { confirmPassword, ...rest } = data;
  return rest;
});
export type RegisterPayload = z.infer<typeof registerPayloadSchema>;
