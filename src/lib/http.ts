import { API_SERVER_URL } from "@/lib/env";
import { useAuthStore } from "@/store/auth";

type HttpOptions<TBody> = Omit<RequestInit, "body"> & {
  auth?: boolean;
  data?: TBody;
};

async function baseFetch<TResponse, TBody = unknown>(
  path: string,
  options: HttpOptions<TBody> = {}
): Promise<TResponse> {
  const token = useAuthStore.getState().token;
  const headers = new Headers(options.headers);

  headers.set("Content-Type", "application/json");

  if (options.auth && token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_SERVER_URL}/api${path}`, {
    ...options,
    headers,
    body: options.data ? JSON.stringify(options.data) : undefined,
  });

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");

  const data = (isJson ? await response.json() : null) as TResponse;

  if (!response.ok) {
    const message =
      (data as Record<string, unknown> | null)?.["message"] ??
      response.statusText;
    throw new Error(String(message));
  }

  return data;
}

export const http = {
  get: <TResponse>(url: string, auth = false) =>
    baseFetch<TResponse>(url, { method: "GET", auth }),

  post: <TResponse, TBody = unknown>(url: string, data: TBody, auth = false) =>
    baseFetch<TResponse, TBody>(url, {
      method: "POST",
      data,
      auth,
    }),

  put: <TResponse, TBody = unknown>(url: string, data: TBody, auth = false) =>
    baseFetch<TResponse, TBody>(url, {
      method: "PUT",
      data,
      auth,
    }),

  patch: <TResponse, TBody = unknown>(url: string, data: TBody, auth = false) =>
    baseFetch<TResponse, TBody>(url, {
      method: "PATCH",
      data,
      auth,
    }),

  delete: <TResponse>(url: string, auth = false) =>
    baseFetch<TResponse>(url, { method: "DELETE", auth }),
};
