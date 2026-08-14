import { createContext, useContext, useEffect, useMemo, useState } from "react";

import {
  fetchUserNotifications,
  markNotificationAsRead,
  subscribeToUserNotifications,
} from "~/api/db/notifications";
import type { NotificationItem } from "~/api/mockStore";
import { useAuth } from "~/hooks/useAuth";

type NotificationContextValue = {
  notifications: NotificationItem[];
  unreadCount: number;
  push: (input: { title: string; body: string; href?: string }) => void;
  markRead: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
};

const NotificationContext = createContext<NotificationContextValue | null>(null);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const refresh = async () => {
    const items = await fetchUserNotifications();
    setNotifications(items);
  };

  useEffect(() => {
    refresh();

    if (user?.id) {
      const unsubscribe = subscribeToUserNotifications(user.id, (newItem) => {
        setNotifications((prev) => [newItem, ...prev]);
      });
      return () => {
        unsubscribe();
      };
    }
  }, [user?.id]);

  const value = useMemo<NotificationContextValue>(
    () => ({
      notifications,
      unreadCount: notifications.filter((item) => !item.read).length,
      push: ({ title, body, href }) => {
        const next: NotificationItem = {
          id: `note-${Math.random().toString(36).slice(2, 10)}`,
          title,
          body,
          href,
          createdAt: new Date().toISOString(),
          read: false,
        };
        setNotifications((prev) => [next, ...prev]);
      },
      markRead: async (id) => {
        await markNotificationAsRead(id);
        setNotifications((prev) =>
          prev.map((item) => (item.id === id ? { ...item, read: true } : item))
        );
      },
      refresh,
    }),
    [notifications],
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within NotificationProvider");
  }

  return context;
}