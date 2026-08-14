import { Link, useLocation } from "react-router";

import { useAuth } from "~/hooks/useAuth";

export function BottomTabBar() {
  const location = useLocation();
  const { ready, user } = useAuth();
  const isWorker = ready && Boolean(user?.roles.includes("worker"));

  const tabs = [
    { to: "/", label: "Home" },
    { to: "/search", label: "Discover" },
    { to: "/bookings", label: "Bookings" },
    { to: "/favorites", label: "Saved" },
    ...(isWorker ? [{ to: "/dashboard", label: "Dashboard" }] : []),
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-primary)]/10 bg-[rgba(255,255,255,0.96)] px-3 py-3 shadow-[0_-8px_30px_rgba(31,41,55,0.08)] backdrop-blur lg:hidden">
      <div className={`mx-auto grid max-w-7xl gap-2 ${tabs.length === 5 ? "grid-cols-5" : "grid-cols-4"}`}>
        {tabs.map((tab) => {
          const active = location.pathname === tab.to || location.pathname.startsWith(`${tab.to}/`);

          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`rounded-full px-2 py-3 text-center text-xs font-semibold transition ${active ? "bg-[var(--color-primary)] text-white shadow-[0_8px_20px_rgba(19,111,99,0.16)]" : "text-slate-600 hover:bg-[var(--color-surface-muted)]"}`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}