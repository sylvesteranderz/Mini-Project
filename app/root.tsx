import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import type { Route } from "./+types/root";
import { BrandMark } from "~/components/common/BrandMark";
import { BottomTabBar } from "~/components/layout/BottomTabBar";
import { Navbar } from "~/components/layout/Navbar";
import { AuthProvider } from "~/context/AuthContext";
import { NotificationProvider } from "~/context/NotificationContext";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/logo.webp", type: "image/webp" },
  { rel: "apple-touch-icon", href: "/logo.webp" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&family=Plus+Jakarta+Sans:wght@400..800&display=swap",
  },
];

export const meta: Route.MetaFunction = () => [
  { title: "ServLink" },
  {
    name: "description",
    content:
      "ServLink helps people quickly find and book trusted local professionals for everyday services.",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-[#FAFAF8] text-slate-800">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppShell />
      </NotificationProvider>
    </AuthProvider>
  );
}

function AppShell() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-dark)]">
      {!isAuthPage && <Navbar />}
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:pb-8 lg:pt-6">
        <Outlet />
      </main>
      {!isAuthPage && <BottomTabBar />}
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl items-center px-4 py-16 text-[var(--color-dark)]">
      <div className="w-full rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex items-center gap-3">
          <BrandMark size="sm" />
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-primary)]">ServLink</p>
        </div>
        <h1 className="mt-3 text-4xl font-semibold text-slate-900">{message}</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">{details}</p>
        {stack && (
          <pre className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-[var(--color-surface-muted)] p-4 text-xs text-slate-700">
            <code>{stack}</code>
          </pre>
        )}
      </div>
    </main>
  );
}
