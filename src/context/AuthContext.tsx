import React, { createContext, useContext, useEffect, useState } from "react";
import type { AxiosResponse } from "axios";
import api, { setAccessToken } from "../api/client";

// Tipos de respuesta del backend
type AuthMe = { id: number; email: string; name?: string; roles: string[] };
type LoginRes = { accessToken: string };
type RefreshRes = { accessToken: string };

type User = AuthMe | null;

type Ctx = {
  user: User;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthCtx = createContext<Ctx | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    // Evito desestructurar para no caer en "implicit any"
    api
      .post<RefreshRes>("/auth/refresh")
      .then((res) => {
        setAccessToken(res.data.accessToken);
        return api.get<AuthMe>("/auth/me");
      })
      .then((meRes) => setUser(meRes.data))
      .catch(() => setUser(null));
  }, []);

  async function login(email: string, password: string) {
    const res = await api.post<LoginRes>("/auth/login", { email, password });
    setAccessToken(res.data.accessToken);
    const me = await api.get<AuthMe>("/auth/me");
    setUser(me.data);
  }

  async function logout() {
    await api.post("/auth/logout");
    setAccessToken(null);
    setUser(null);
  }

  return (
    <AuthCtx.Provider value={{ user, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("AuthProvider missing");
  return ctx;
}
