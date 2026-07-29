import { createContext, useContext, useEffect, useMemo, useState } from "react";

import {
  getNotificationsList,
  markNotificationRead,
  type NotificationItem,
} from "~/api/mockStore";

type NotificationContextValue = {
  notifications: NotificationItem[];
  unreadCount: number;
  push: (input: { title: string; body: string; href?: string }) => void;
  markRead: (id: string) => Promise<void>;
  refresh: () => void;
};

const NotificationContext = createContext<NotificationContextValue | null>(null);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const refresh = () => {
    setNotifications(getNotificationsList());
  };

  useEffect(() => {
    refresh();
  }, []);

  const value = useMemo<NotificationContextValue>(
    () => ({
      notifications,
      unreadCount: notifications.filter((item) => !item.read).length,
      push: ({ title, body, href }) => {
        const next = [
          {
            id: `note-${Math.random().toString(36).slice(2, 10)}`,
            title,
            body,
            href,
            createdAt: new Date().toISOString(),
            read: false,
          },
          ...notifications,
        ];
        setNotifications(next);
      },
      markRead: async (id) => {
        await markNotificationRead(id);
        refresh();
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