import { Link, useLocation } from "react-router";

import { BrandMark } from "~/components/common/BrandMark";
import { useAuth } from "~/hooks/useAuth";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";

export function Navbar() {
  const { user, ready, logout } = useAuth();
  const location = useLocation();

  const compact = location.pathname.startsWith("/login") || location.pathname.startsWith("/signup");

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-[rgba(250,250,248,0.92)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <BrandMark />
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-slate-900">ServLink</p>
            <p className="text-xs text-slate-500">Trusted local services, fast</p>
          </div>
        </Link>

        {!compact && (
          <nav className="hidden min-w-0 flex-1 items-center justify-center px-6 md:flex md:flex-col md:gap-3">
            <label className="flex w-full max-w-xl items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-soft">
              <span className="text-sm text-slate-500">Search</span>
              <input
                type="search"
                placeholder="Electrician, plumber, barber, carpenter..."
                className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                aria-label="Search services"
              />
            </label>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600">
              <Link to="/signup?role=worker&next=%2Fonboarding%2Fworker" className="hover:text-[var(--color-primary)]">
                Become a Professional
              </Link>
              <Link to="/search" className="hover:text-[var(--color-primary)]">
                Categories
              </Link>
              <Link to="/#about" className="hover:text-[var(--color-primary)]">
                About
              </Link>
              <Link to="/#support" className="hover:text-[var(--color-primary)]">
                Support
              </Link>
            </div>
          </nav>
        )}

        <div className="flex items-center gap-2">
          {ready && user ? (
            <>
              <div className="hidden flex-col items-end sm:flex">
                <span className="text-sm font-medium text-slate-900">{user.name}</span>
                <span className="text-xs text-slate-500">{user.roles.join(" / ")}</span>
              </div>
              <Button variant="secondary" onClick={logout}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-[var(--color-surface-muted)]">
                Log in
              </Link>
              <Link to="/signup" className="rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white shadow-soft">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}