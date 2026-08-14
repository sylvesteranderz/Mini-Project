import { supabase } from "../supabase";
import {
  getNotificationsList as getMockNotifications,
  markNotificationRead as markMockNotificationRead,
  type NotificationItem,
} from "../mockStore";

export async function fetchUserNotifications(): Promise<NotificationItem[]> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return getMockNotifications();
  }

  try {
    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return getMockNotifications();
    }

    return data.map((n) => ({
      id: n.id,
      title: n.title,
      body: n.body,
      href: n.href,
      read: n.read,
      createdAt: n.created_at,
    }));
  } catch {
    return getMockNotifications();
  }
}

export async function markNotificationAsRead(id: string): Promise<void> {
  try {
    await supabase.from("notifications").update({ read: true }).eq("id", id);
  } catch {
    await markMockNotificationRead(id);
  }
}

export function subscribeToUserNotifications(
  userId: string,
  onNewNotification: (item: NotificationItem) => void,
) {
  const channel = supabase
    .channel(`user-notifications:${userId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "notifications",
        filter: `user_id=eq.${userId}`,
      },
      (payload) => {
        const n = payload.new as {
          id: string;
          title: string;
          body: string;
          href?: string;
          read: boolean;
          created_at: string;
        };
        onNewNotification({
          id: n.id,
          title: n.title,
          body: n.body,
          href: n.href,
          read: n.read,
          createdAt: n.created_at,
        });
      },
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
