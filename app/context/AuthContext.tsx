import { createContext, useContext, useEffect, useMemo, useState } from "react";

import {
  addRole,
  getCurrentUser,
  getCurrentWorkerProfile,
  logIn,
  logOut,
  resetPassword,
  signUp,
  updateMe,
  updateWorkerProfile,
} from "~/api/auth";
import type { Role, User, WorkerProfile } from "~/api/mockStore";

type AuthContextValue = {
  ready: boolean;
  user: User | null;
  workerProfile: WorkerProfile | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (input: { name: string; email: string; phone: string; password: string; role: Role }) => Promise<void>;
  logout: () => Promise<void>;
  resetUserPassword: (email: string) => Promise<void>;
  updateAccount: (patch: Partial<Pick<User, "name" | "phone" | "avatarUrl" | "roles">>) => Promise<void>;
  updateProfile: (patch: Partial<WorkerProfile>) => Promise<void>;
  enableRole: (role: Role) => Promise<void>;
  refresh: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [workerProfile, setWorkerProfile] = useState<WorkerProfile | null>(null);

  const refresh = () => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setWorkerProfile(currentUser ? getCurrentWorkerProfile(currentUser.id) : null);
  };

  useEffect(() => {
    refresh();
    setReady(true);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      user,
      workerProfile,
      login: async (email, password) => {
        await logIn(email, password);
        refresh();
      },
      signup: async (input) => {
        await signUp(input);
        refresh();
      },
      logout: async () => {
        await logOut();
        refresh();
      },
      resetUserPassword: async (email) => {
        await resetPassword(email);
      },
      updateAccount: async (patch) => {
        await updateMe(patch);
        refresh();
      },
      updateProfile: async (patch) => {
        await updateWorkerProfile(patch);
        refresh();
      },
      enableRole: async (role) => {
        await addRole(role);
        refresh();
      },
      refresh,
    }),
    [ready, user, workerProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider");
  }

  return context;
}