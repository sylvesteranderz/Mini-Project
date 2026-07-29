import { Link } from "react-router";

import { Card } from "~/components/common/Card";
import { useNotifications } from "~/context/NotificationContext";
import { formatDateTime } from "~/utils/format";

export default function NotificationsRoute() {
  const { notifications, unreadCount, markRead } = useNotifications();

  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold text-white">Notifications</h1>
          <p className="mt-2 text-sm text-slate-300">{unreadCount} unread updates</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {notifications.map((notification) => (
          <button
            key={notification.id}
            onClick={() => markRead(notification.id)}
            className={`w-full rounded-2xl border px-4 py-4 text-left transition ${notification.read ? "border-white/8 bg-white/5" : "border-cyan-400/20 bg-cyan-400/10"}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium text-white">{notification.title}</p>
                <p className="mt-1 text-sm text-slate-300">{notification.body}</p>
                {notification.href && (
                  <Link to={notification.href} className="mt-2 inline-flex text-sm font-semibold text-cyan-300">
                    Open link
                  </Link>
                )}
              </div>
              <span className="text-xs text-slate-400">{formatDateTime(notification.createdAt)}</span>
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}