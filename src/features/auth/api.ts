import { http } from "@/lib/http";
import {
  LoginInput,
  LoginResponse,
  RegisterInput,
  RegisterResponse,
} from "./types";

export async function login(data: LoginInput) {
  return http.post<LoginResponse, LoginInput>("/auth/login", data);
}

export async function register(data: RegisterInput) {
  return http.post<RegisterResponse, RegisterInput>("/auth/register", data);
}
