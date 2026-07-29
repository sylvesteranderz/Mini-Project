import { Link, useLocation } from "react-router";

const tabs = [
  { to: "/", label: "Home" },
  { to: "/search", label: "Search" },
  { to: "/bookings", label: "Bookings" },
  { to: "/notifications", label: "Alerts" },
  { to: "/profile", label: "Profile" },
];

export function BottomTabBar() {
  const location = useLocation();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white px-3 py-3 shadow-[0_-8px_30px_rgba(31,41,55,0.08)] lg:hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-5 gap-2">
        {tabs.map((tab) => {
          const active = location.pathname === tab.to || location.pathname.startsWith(`${tab.to}/`);

          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`rounded-full px-2 py-3 text-center text-xs font-medium transition ${active ? "bg-[var(--color-primary)] text-white" : "text-slate-600 hover:bg-[var(--color-surface-muted)]"}`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}