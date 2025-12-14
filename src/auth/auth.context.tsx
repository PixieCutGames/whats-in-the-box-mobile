import React, { createContext, useEffect, useState } from "react";
import { loginApi, getCurrentUserApi } from "./auth.api";
import { saveToken, clearToken, getToken } from "./auth.storage";

type User = {
  id: string;
  email: string;
  name?: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
  refreshUser: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Load initial token + user
  useEffect(() => {
    (async () => {
      const token = await getToken();
      if (token) {
        try {
          const userData = await getCurrentUserApi();
          setUser(userData);
        } catch {
          await clearToken();
        }
      }
      setLoading(false);
    })();
  }, []);

  const login = async (email: string, password: string) => {
    const data = await loginApi(email, password);
    console.log(data);

    await saveToken(data.token);
    const userData = await getCurrentUserApi();
    setUser(userData);
  };

  const logout = async () => {
    await clearToken();
    setUser(null);
  };

  const refreshUser = async () => {
    const userData = await getCurrentUserApi();
    setUser(userData);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}
