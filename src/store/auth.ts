import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { decodeJwt, isExpired, JwtPayload } from "@/lib/jwt";

type AuthState = {
  token: string | null;
  user: JwtPayload | null;
  setToken: (token: string | null) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,

      setToken: (token) => {
        const user = decodeJwt(token);
        set({ token, user });
      },

      logout: () => set({ token: null, user: null }),

      isAuthenticated: () => {
        const t = get().token;
        if (!t) return false;
        return !isExpired(t);
      },
    }),
    {
      name: "auth-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ token: s.token, user: s.user }),
    }
  )
);
