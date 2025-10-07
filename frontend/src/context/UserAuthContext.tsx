import { createContext, useContext } from "react";
import { useAuth } from "react-oidc-context";
import { useEffect, useState } from 'react';
import { signOutRedirect } from "../auth/authUtils";

type UserAuthContextType = {
  user: string | null;
  email: string;
  signIn: () => void;
  signOut: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<UserAuthContextType | undefined>(undefined);

export const UserAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const auth = useAuth();
  const [user, setUser] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    setIsAuthenticated(auth.isAuthenticated);
    setUser(auth.user?.profile.name ?? null);
    setEmail(auth.user?.profile.email ?? "")

    return () => {
    }
  }, [auth]);

  // ログイン処理
  const signIn = () => {
    auth.signinRedirect();    // Cognito ログイン処理
  };

  // ログアウト処理
  const signOut = () => {
    auth.removeUser();
    signOutRedirect();
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, isAuthenticated, email }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useUserAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};
