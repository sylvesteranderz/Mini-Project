import { Link } from "react-router";

import { Card } from "~/components/common/Card";
import { useNotifications } from "~/context/NotificationContext";
import { formatDateTime } from "~/utils/format";

export default function NotificationsRoute() {
  const { notifications, unreadCount, markRead } = useNotifications();

  return (
    <section className="space-y-6">
      <Card className="space-y-3">
        <h1 className="text-3xl font-semibold text-slate-900">Notifications</h1>
        <p className="text-sm text-slate-600">{unreadCount} unread updates</p>
      </Card>

      <div className="space-y-3">
        {notifications.map((notification) => (
          <button
            key={notification.id}
            onClick={() => markRead(notification.id)}
            className={`w-full rounded-[1.25rem] border px-4 py-4 text-left transition ${notification.read ? "border-slate-200 bg-white" : "border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5"}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium text-slate-900">{notification.title}</p>
                <p className="mt-1 text-sm text-slate-600">{notification.body}</p>
                {notification.href && (
                  <Link to={notification.href} className="mt-2 inline-flex text-sm font-semibold text-[var(--color-primary)]">
                    Open link
                  </Link>
                )}
              </div>
              <span className="text-xs text-slate-500">{formatDateTime(notification.createdAt)}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
