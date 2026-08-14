import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";

import { BrandMark } from "~/components/common/BrandMark";
import { useNotifications } from "~/context/NotificationContext";
import { useAuth } from "~/hooks/useAuth";
import { ADMIN_EMAILS } from "~/lib/adminEmails";

export function Navbar() {
  const { user, ready, logout } = useAuth();
  const { notifications, unreadCount, markRead } = useNotifications();
  const location = useLocation();
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);
  const [activeDropdown, setActiveDropdown] = useState<"menu" | "notifications" | null>(null);
  const [showPromoDialog, setShowPromoDialog] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [navSearchQuery, setNavSearchQuery] = useState("");

  const compact = location.pathname.startsWith("/login") || location.pathname.startsWith("/signup");
  const activePath = location.pathname;
  const isWorker = ready && Boolean(user?.roles.includes("worker"));
  const navItems = [
    { id: "discover", label: "Discover", to: "/search", icon: "◎" },
    { id: "saved", label: "Saved", to: "/favorites", icon: "🔖" },
    { id: "bookings", label: "Bookings", to: "/bookings", icon: "📅" },
    ...(isWorker ? [{ id: "dashboard", label: "Dashboard", to: "/dashboard", icon: "📊" }] : []),
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (navSearchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(navSearchQuery.trim())}`);
    } else {
      navigate("/search");
    }
  };

  const closeDropdown = () => setActiveDropdown(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setShowPromoDialog(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
  }, [location.pathname]);

  const toggleNotifications = () => {
    setActiveDropdown((current) => (current === "notifications" ? null : "notifications"));
  };

  const toggleMenu = () => {
    setActiveDropdown((current) => (current === "menu" ? null : "menu"));
  };

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-[var(--color-primary)]/10 bg-[rgba(250,250,248,0.95)] backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <BrandMark />
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-slate-900">LocalFix</p>
              <p className="text-xs text-slate-500">Real people. Real skills.</p>
            </div>
          </Link>

          {!compact && (
            <nav className="hidden min-w-0 flex-1 items-center justify-center px-6 md:flex md:flex-col md:gap-3">
              <form onSubmit={handleSearchSubmit} className="w-full max-w-xl">
                <label className="flex w-full items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-[0_10px_25px_rgba(19,111,99,0.08)]">
                  <span className="text-sm text-slate-500">Search</span>
                  <input
                    type="search"
                    value={navSearchQuery}
                    onChange={(e) => setNavSearchQuery(e.target.value)}
                    placeholder="Electrician, plumber, barber, carpenter..."
                    className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                    aria-label="Search services"
                  />
                </label>
              </form>
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
                {navItems.map((item) => {
                  const isActive = item.to === "/search" ? activePath.startsWith("/search") || activePath === "/" : activePath.startsWith(item.to);

                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      className={`flex items-center gap-2 rounded-full px-3 py-2 transition ${isActive ? "bg-slate-900 text-white" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}
                    >
                      <span className="text-base">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
                <Link to="/signup?role=worker&next=%2Fonboarding%2Fworker" className="rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900">
                  Become a Provider
                </Link>
              </div>
            </nav>
          )}

          <div className="relative flex items-center gap-2" ref={menuRef}>
            <div className="relative">
              <button
                type="button"
                onClick={toggleNotifications}
                aria-expanded={activeDropdown === "notifications"}
                aria-haspopup="menu"
                aria-label="Open notifications"
                className="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[var(--color-primary)]/30 hover:text-[var(--color-primary)]"
              >
                <BellIcon />
                {unreadCount > 0 && (
                  <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[var(--color-error)] ring-2 ring-white" />
                )}
              </button>

              {activeDropdown === "notifications" && (
                <div className="absolute right-0 top-14 z-30 w-80 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(31,41,55,0.12)]">
                  <div className="flex items-center justify-between px-3 py-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Notifications</p>
                      <p className="text-xs text-slate-500">{unreadCount} unread updates</p>
                    </div>
                    <Link
                      to="/notifications"
                      onClick={closeDropdown}
                      className="text-xs font-semibold text-[var(--color-primary)] transition hover:text-[#11584f]"
                    >
                      View all
                    </Link>
                  </div>

                  <div className="max-h-80 space-y-1 overflow-auto px-1 pb-1">
                    {notifications.length > 0 ? (
                      notifications.map((notification) => {
                        const content = (
                          <>
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-slate-900">{notification.title}</p>
                                <p className="mt-1 line-clamp-2 text-sm text-slate-600">{notification.body}</p>
                              </div>
                              {!notification.read && <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-primary)]" />}
                            </div>
                            <p className="mt-2 text-xs text-slate-500">{new Intl.DateTimeFormat("en-GH", { dateStyle: "medium", timeStyle: "short" }).format(new Date(notification.createdAt))}</p>
                          </>
                        );

                        const itemClasses = `block w-full rounded-2xl px-3 py-3 text-left transition hover:bg-[var(--color-surface-muted)] ${notification.read ? "opacity-90" : "bg-[var(--color-primary)]/5"}`;

                        return notification.href ? (
                          <Link
                            key={notification.id}
                            to={notification.href}
                            onClick={async () => {
                              closeDropdown();
                              await markRead(notification.id);
                            }}
                            className={itemClasses}
                          >
                            {content}
                          </Link>
                        ) : (
                          <button
                            key={notification.id}
                            type="button"
                            onClick={async () => {
                              closeDropdown();
                              await markRead(notification.id);
                            }}
                            className={itemClasses}
                          >
                            {content}
                          </button>
                        );
                      })
                    ) : (
                      <div className="rounded-2xl px-3 py-6 text-center text-sm text-slate-600">
                        Your conversations and updates will appear here.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={activeDropdown === "menu"}
                aria-haspopup="menu"
                aria-label="Open menu"
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[var(--color-primary)]/30 hover:text-[var(--color-primary)]"
              >
                <MenuIcon />
              </button>

              {activeDropdown === "menu" && (
                <div className="absolute right-0 top-14 z-30 w-56 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(31,41,55,0.12)]">
                  {ready && user && (
                    <div className="border-b border-slate-100 px-3 py-2">
                      <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.roles.join(" / ")}</p>
                    </div>
                  )}

                  <MenuLink to="/#support" onClick={closeDropdown}>
                    Help Center
                  </MenuLink>
                  {ready && user && !user.roles.includes("worker") && (
                    <MenuLink to="/signup?role=worker&next=%2Fonboarding%2Fworker" onClick={closeDropdown}>
                      Become a Provider
                    </MenuLink>
                  )}
                  <MenuButton
                    onClick={() => {
                      closeDropdown();
                      setShowPromoDialog(true);
                    }}
                  >
                    Promo code
                  </MenuButton>

                  {ready && !user && (
                    <>
                      <MenuLink to="/login" onClick={closeDropdown}>
                        Sign in
                      </MenuLink>
                      <MenuLink to="/signup" onClick={closeDropdown}>
                        Sign up
                      </MenuLink>
                    </>
                  )}

                  {ready && user && (
                    <>
                      <div className="my-1 border-t border-slate-100" />
                      <MenuLink to="/profile" onClick={closeDropdown}>
                        Profile
                      </MenuLink>
                      {ADMIN_EMAILS.includes(user.email) && (
                        <MenuLink to="/admin" onClick={closeDropdown}>
                          Admin Panel
                        </MenuLink>
                      )}
                      <MenuButton
                        onClick={() => {
                          closeDropdown();
                          logout();
                        }}
                      >
                        Sign out
                      </MenuButton>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {showPromoDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
          <div className="w-full max-w-sm rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(31,41,55,0.16)]">
            <h2 className="text-lg font-semibold text-slate-900">Enter promo code</h2>
            <p className="mt-1 text-sm text-slate-600">Apply a discount code to your next booking.</p>
            <input
              type="text"
              value={promoCode}
              onChange={(event) => setPromoCode(event.target.value)}
              placeholder="e.g. LOCALFIX10"
              className="mt-4 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[var(--color-primary)] focus:outline-none"
            />
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowPromoDialog(false);
                  setPromoCode("");
                }}
                className="flex-1 rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPromoDialog(false);
                  setPromoCode("");
                }}
                className="flex-1 rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#11584f]"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function MenuLink({
  to,
  children,
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center rounded-2xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-primary)]"
    >
      {children}
    </Link>
  );
}

function MenuButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center rounded-2xl px-3 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-primary)]"
    >
      {children}
    </button>
  );
}

function BellIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 stroke-current">
      <path d="M15 17H9m9-5V11a6 6 0 10-12 0v1c0 2.2-.7 3.8-1.5 5h15c-.8-1.2-1.5-2.8-1.5-5z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 19a2 2 0 004 0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 stroke-current">
      <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
