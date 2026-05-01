"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { ROUTES } from "@/config/routes";
import { type AuthUser, logout as logoutApi } from "@/services/authService";

const STORAGE_AUTH = "ppnexus_auth";
const STORAGE_USER = "ppnexus_user";
const SIGNED_OUT = "signed_out";
const SIGNED_IN = "signed_in";

export interface User {
  id: string;
  email: string;
  name: string;
  /** Profile photo — absolute URL or path under `public/` (leading `/`). */
  imageUrl?: string;
}

const DEFAULT_USER_AVATAR = "/images/profile/user-default.jpg";

const DEMO_USER: User = {
  id: "demo-user-001",
  email: "bruno.silva@example.com",
  name: "Bruno Silva",
  imageUrl: DEFAULT_USER_AVATAR,
};

function mapAuthUser(u: AuthUser): User {
  const name = `${u.firstName} ${u.lastName}`.trim();
  return {
    id: u.id,
    email: u.email,
    name: name || u.email,
    imageUrl: u.imageUrl?.trim() || DEFAULT_USER_AVATAR,
  };
}

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (user: User) => void;
  signInFromAuthUser: (u: AuthUser) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Client session for the app. Persists user JSON in `localStorage` when signed in.
 * Call `signIn` / `signInFromAuthUser` after successful login or register API calls.
 * `logout` clears storage, ends the stub API session, and navigates to login.
 */
export default function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const auth = localStorage.getItem(STORAGE_AUTH);
      const raw = localStorage.getItem(STORAGE_USER);
      if (auth === SIGNED_OUT) {
        setUser(null);
      } else if (raw) {
        const parsed = JSON.parse(raw) as User;
        setUser({
          ...parsed,
          imageUrl: parsed.imageUrl?.trim() || DEFAULT_USER_AVATAR,
        });
      } else {
        setUser(DEMO_USER);
        localStorage.setItem(STORAGE_AUTH, SIGNED_IN);
        localStorage.setItem(STORAGE_USER, JSON.stringify(DEMO_USER));
      }
    } catch {
      setUser(DEMO_USER);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signIn = useCallback((next: User) => {
    const normalized: User = {
      ...next,
      imageUrl: next.imageUrl?.trim() || DEFAULT_USER_AVATAR,
    };
    localStorage.setItem(STORAGE_AUTH, SIGNED_IN);
    localStorage.setItem(STORAGE_USER, JSON.stringify(normalized));
    setUser(normalized);
  }, []);

  const signInFromAuthUser = useCallback(
    (u: AuthUser) => {
      signIn(mapAuthUser(u));
    },
    [signIn],
  );

  const logout = useCallback(async () => {
    try {
      await logoutApi();
    } catch {
      /* still clear client session */
    }
    localStorage.setItem(STORAGE_AUTH, SIGNED_OUT);
    localStorage.removeItem(STORAGE_USER);
    setUser(null);
    router.replace(ROUTES.login);
  }, [router]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user != null,
      isLoading,
      signIn,
      signInFromAuthUser,
      logout,
    }),
    [user, isLoading, signIn, signInFromAuthUser, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
