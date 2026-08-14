import { supabase } from "./supabase";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import {
  getCurrentWorkerProfile,
  updateWorkerProfile as updateLocalWorkerProfile,
  syncUserToMockStore,
  type Role,
  type User,
  type WorkerProfile,
} from "./mockStore";

export function mapSupabaseUser(sbUser: SupabaseUser | null): User | null {
  if (!sbUser) return null;
  const metadata = sbUser.user_metadata || {};
  return {
    id: sbUser.id,
    name: metadata.name || metadata.full_name || sbUser.email?.split("@")[0] || "User",
    email: sbUser.email || "",
    phone: metadata.phone || sbUser.phone || "",
    avatarUrl: metadata.avatar_url || metadata.avatarUrl,
    roles: Array.isArray(metadata.roles) && metadata.roles.length > 0 ? metadata.roles : ["customer"],
    createdAt: sbUser.created_at,
  };
}

export async function signUp(input: {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
}) {
  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        name: input.name,
        phone: input.phone,
        roles: [input.role],
      },
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  const mappedUser = mapSupabaseUser(data.user);
  syncUserToMockStore(mappedUser);

  if (input.role === "worker" && data.user) {
    await updateLocalWorkerProfile({
      userId: data.user.id,
      category: "plumbing",
      bio: "I help people around my area with reliable service and clear communication.",
      yearsExperience: 1,
      serviceArea: { town: "Accra", radiusKm: 10 },
      priceGuide: [{ label: "Starter visit", priceFrom: 100 }],
      verificationStatus: "unverified",
      ratingAverage: 0,
      ratingCount: 0,
      workingHours: [{ day: "Mon-Fri", start: "08:00", end: "17:00" }],
    });
  }

  return {
    user: mappedUser,
    workerProfile: data.user ? getCurrentWorkerProfile(data.user.id) : null,
    needsEmailConfirmation: !data.session,
  };
}

export async function logIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  const mappedUser = mapSupabaseUser(data.user);
  syncUserToMockStore(mappedUser);

  return { user: mappedUser, workerProfile: data.user ? getCurrentWorkerProfile(data.user.id) : null };
}

export async function logOut() {
  const { error } = await supabase.auth.signOut();
  syncUserToMockStore(null);
  if (error) {
    throw new Error(error.message);
  }
}

export async function resetPassword(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email);
  if (error) {
    throw new Error(error.message);
  }
  return true;
}

export async function updateMe(patch: Partial<Pick<User, "name" | "phone" | "avatarUrl" | "roles">>) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    throw new Error("You must be signed in.");
  }

  const existingMeta = user.user_metadata || {};
  const newMeta = {
    ...existingMeta,
    ...(patch.name !== undefined ? { name: patch.name } : {}),
    ...(patch.phone !== undefined ? { phone: patch.phone } : {}),
    ...(patch.avatarUrl !== undefined ? { avatar_url: patch.avatarUrl } : {}),
    ...(patch.roles !== undefined ? { roles: patch.roles } : {}),
  };

  const { data, error } = await supabase.auth.updateUser({
    data: newMeta,
  });

  if (error) {
    throw new Error(error.message);
  }

  const mappedUser = mapSupabaseUser(data.user);
  syncUserToMockStore(mappedUser);
  return mappedUser;
}

export async function updateWorkerProfile(input: Partial<WorkerProfile>) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    throw new Error("You must be signed in.");
  }
  return updateLocalWorkerProfile(input);
}

export async function addRole(role: Role) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    throw new Error("You must be signed in.");
  }

  const existingMeta = user.user_metadata || {};
  const currentRoles: Role[] = Array.isArray(existingMeta.roles) ? existingMeta.roles : ["customer"];
  const updatedRoles = currentRoles.includes(role) ? currentRoles : [...currentRoles, role];

  const { data, error } = await supabase.auth.updateUser({
    data: {
      ...existingMeta,
      roles: updatedRoles,
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  if (role === "worker" && !getCurrentWorkerProfile(user.id)) {
    await updateLocalWorkerProfile({
      userId: user.id,
      category: "plumbing",
      bio: "",
      yearsExperience: 0,
      serviceArea: { town: "Accra", radiusKm: 10 },
      priceGuide: [],
      verificationStatus: "unverified",
      ratingAverage: 0,
      ratingCount: 0,
      workingHours: [],
    });
  }

  const mappedUser = mapSupabaseUser(data.user);
  syncUserToMockStore(mappedUser);
  return mappedUser;
}

export async function getMe() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return null;
  }
  const mapped = mapSupabaseUser(user);
  return {
    user: mapped,
    workerProfile: getCurrentWorkerProfile(user.id),
  };
}

export { getCurrentWorkerProfile };