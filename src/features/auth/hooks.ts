"use client";

import { useAuthStore } from "@/store/auth";
import { useMutation } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { login, register } from "./api";
import { LoginInput, RegisterPayload } from "./types";

export function useRegistration() {
  const router = useRouter();
  const setToken = useAuthStore((state) => state.setToken);

  return useMutation({
    mutationFn: (data: RegisterPayload) => register(data),

    onSuccess: async (_, variables) => {
      toast.success("Registrasi berhasil! Silakan login.");
      const res = await login({
        username: variables.username,
        password: variables.password,
      });

      const token = res.data.access_token;
      setToken(token);
      Cookies.set("token", token, { path: "/" });
      router.push("/dashboard");
    },
    onError: (err: unknown) => {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan";
      toast.error(message);
    },
  });
}

export function useLogin() {
  const router = useRouter();
  const setToken = useAuthStore((state) => state.setToken);

  return useMutation({
    mutationFn: (data: LoginInput) => login(data),

    onSuccess: (res) => {
      const token = res.data.access_token;

      setToken(token);
      Cookies.set("token", token, { path: "/" });

      toast.success("Sign in successfully");
      router.push("/dashboard");
    },

    onError: (err: unknown) => {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan";
      toast.error(message);
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const logoutStore = useAuthStore((s) => s.logout);

  const logout = () => {
    logoutStore();
    Cookies.remove("token");
    toast.success("You have been logged out");
    router.push("/auth/login");
  };

  return logout;
}
