import { jwtDecode } from "jwt-decode";

export type JwtPayload = {
  sub: string;
  email?: string;
  role?: string;
  exp?: number;
};

export const decodeJwt = (token: string | null) => {
  if (!token) return null;
  try {
    return jwtDecode<JwtPayload>(token);
  } catch {
    return null;
  }
};

export const isExpired = (token: string | null) => {
  const d = decodeJwt(token);
  if (!d?.exp) return false;
  return Date.now() >= d.exp * 1000;
};
