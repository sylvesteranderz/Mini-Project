import { createContext, useContext, useEffect, useMemo, useState } from "react";

import {
  addRole,
  getCurrentWorkerProfile,
  logIn,
  logOut,
  mapSupabaseUser,
  resetPassword,
  signUp,
  updateMe,
  updateWorkerProfile,
} from "~/api/auth";
import { supabase } from "~/api/supabase";
import { syncUserToMockStore, type Role, type User, type WorkerProfile } from "~/api/mockStore";

type AuthContextValue = {
  ready: boolean;
  user: User | null;
  workerProfile: WorkerProfile | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (input: {
    name: string;
    email: string;
    phone: string;
    password: string;
    role: Role;
  }) => Promise<{ needsEmailConfirmation: boolean }>;
  logout: () => Promise<void>;
  resetUserPassword: (email: string) => Promise<void>;
  updateAccount: (patch: Partial<Pick<User, "name" | "phone" | "avatarUrl" | "roles">>) => Promise<void>;
  updateProfile: (patch: Partial<WorkerProfile>) => Promise<void>;
  enableRole: (role: Role) => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [workerProfile, setWorkerProfile] = useState<WorkerProfile | null>(null);

  const applyUser = (mappedUser: User | null) => {
    setUser(mappedUser);
    syncUserToMockStore(mappedUser);
    setWorkerProfile(mappedUser ? getCurrentWorkerProfile(mappedUser.id) : null);
  };

  const refresh = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    const mapped = mapSupabaseUser(session?.user ?? null);
    applyUser(mapped);
  };

  useEffect(() => {
    // Initial session load
    supabase.auth.getSession().then(({ data: { session } }) => {
      const mapped = mapSupabaseUser(session?.user ?? null);
      applyUser(mapped);
      setReady(true);
    });

    // Realtime auth listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        const mapped = mapSupabaseUser(session?.user ?? null);
        applyUser(mapped);
        setReady(true);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      user,
      workerProfile,
      login: async (email, password) => {
        await logIn(email, password);
        await refresh();
      },
      signup: async (input) => {
        const result = await signUp(input);
        await refresh();
        return { needsEmailConfirmation: result.needsEmailConfirmation };
      },
      logout: async () => {
        await logOut();
        applyUser(null);
      },
      resetUserPassword: async (email) => {
        await resetPassword(email);
      },
      updateAccount: async (patch) => {
        const updated = await updateMe(patch);
        applyUser(updated);
      },
      updateProfile: async (patch) => {
        await updateWorkerProfile(patch);
        if (user) {
          setWorkerProfile(getCurrentWorkerProfile(user.id));
        }
      },
      enableRole: async (role) => {
        const updated = await addRole(role);
        applyUser(updated);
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