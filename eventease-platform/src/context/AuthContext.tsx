import React, { createContext, useContext, useState, useCallback } from "react";
import { User } from "@/data/mockData";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: "user" | "vendor") => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const token = localStorage.getItem("eventify_token");
    const saved = localStorage.getItem("eventify_user");
    if (!token) return null;
    return saved ? JSON.parse(saved) : null;
  });

  const API_BASE = (import.meta as any).env?.VITE_API_BASE || "http://localhost:3001";

  const fetchMe = async (token: string): Promise<User | null> => {
    const res = await fetch(`${API_BASE}/api/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const u: User = {
      id: data._id || data.id,
      name: data.name,
      email: data.email,
      role: data.role,
      avatar: undefined,
      phone: undefined,
      createdAt: data.createdAt ? String(data.createdAt).slice(0, 10) : new Date().toISOString().split("T")[0],
    };
    return u;
  };

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        if (!res.ok) return false;
        const data = await res.json();
        const token: string = data.token;
        if (!token) return false;
        localStorage.setItem("eventify_token", token);
        const me = await fetchMe(token);
        if (!me) return false;
        setUser(me);
        localStorage.setItem("eventify_user", JSON.stringify(me));
        return true;
      } catch {
        return false;
      }
    },
    [API_BASE]
  );

  const register = useCallback(
    async (name: string, email: string, password: string, role: "user" | "vendor") => {
      try {
        const body: Record<string, any> = { name, email, password, role };
        if (role === "vendor") {
          body.businessName = name ? `${name} Vendor` : `Vendor ${Date.now()}`;
        }
        const res = await fetch(`${API_BASE}/api/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!res.ok) return false;
        const data = await res.json();
        const token: string = data.token;
        if (!token) return false;
        localStorage.setItem("eventify_token", token);
        const me = await fetchMe(token);
        if (!me) return false;
        setUser(me);
        localStorage.setItem("eventify_user", JSON.stringify(me));
        return true;
      } catch {
        return false;
      }
    },
    [API_BASE]
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("eventify_user");
    localStorage.removeItem("eventify_token");
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
