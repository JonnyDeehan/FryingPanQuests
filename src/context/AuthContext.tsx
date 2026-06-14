import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

/**
 * Mock auth for now - a username kept in localStorage so refreshes stay
 * "logged in". To be replaced with real accounts later.
 */

const USER_KEY = 'fryingpan-user';

interface AuthContextValue {
  user: string | null;
  login: (name: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(() => localStorage.getItem(USER_KEY));

  const login = (name: string) => {
    localStorage.setItem(USER_KEY, name);
    setUser(name);
  };

  const logout = () => {
    localStorage.removeItem(USER_KEY);
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
