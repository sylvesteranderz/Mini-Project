import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router";

import { getMarketplaceProviders, updateProviderVerification, type MarketplaceProvider } from "~/api/marketplace";
import { getBookingsForCurrentUser } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { ProtectedRoute } from "~/components/ProtectedRoute";
import { useAuth } from "~/hooks/useAuth";
import { ADMIN_EMAILS } from "~/lib/adminEmails";

export default function AdminRoute() {
  return (
    <ProtectedRoute>
      <AdminPage />
    </ProtectedRoute>
  );
}

function AdminPage() {
  const { user } = useAuth();

  if (!user || !ADMIN_EMAILS.includes(user.email)) {
    return <Navigate to="/" replace />;
  }
  const [providers, setProviders] = useState<MarketplaceProvider[]>([]);
  const [filter, setFilter] = useState<"all" | "pending" | "verified">("all");
  const bookings = getBookingsForCurrentUser("all");

  useEffect(() => {
    let cancelled = false;
    getMarketplaceProviders().then((result) => {
      if (!cancelled) setProviders(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const totalVerified = providers.filter((p) => p.verified).length;
  const totalPending = providers.filter((p) => !p.verified).length;

  const filteredProviders = providers.filter((p) => {
    if (filter === "verified") return p.verified;
    if (filter === "pending") return !p.verified;
    return true;
  });

  const handleToggleVerification = async (providerId: string, currentStatus: boolean) => {
    await updateProviderVerification(providerId, !currentStatus);
    setProviders(await getMarketplaceProviders());
  };

  const stats = [
    { label: "Total providers", value: String(providers.length) },
    { label: "Verified pros", value: String(totalVerified) },
    { label: "Pending verification", value: String(totalPending) },
    { label: "Total bookings", value: String(bookings.length) },
  ];

  return (
    <section className="space-y-6">
      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge tone="muted">Admin Panel</Badge>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Platform Administration</h1>
            <p className="mt-1 text-sm text-slate-600">
              Logged in as <span className="font-semibold text-slate-900">{user?.email || user?.name || "Admin"}</span>
            </p>
          </div>
          <Link to="/search" className="text-sm font-semibold text-[var(--color-primary)]">
            Go to marketplace →
          </Link>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="space-y-2">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{stat.label}</p>
            <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge tone="muted">Provider Verification Queue</Badge>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  filter === "all" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                All ({providers.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter("pending")}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  filter === "pending" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Pending ({totalPending})
              </button>
              <button
                type="button"
                onClick={() => setFilter("verified")}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  filter === "verified" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Verified ({totalVerified})
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {filteredProviders.map((provider) => (
              <div
                key={provider.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={provider.avatarUrl}
                    alt={provider.name}
                    className="h-12 w-12 rounded-2xl object-cover"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">{provider.businessName}</p>
                    <p className="text-sm text-slate-500">{provider.name} · {provider.category} · {provider.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge tone={provider.verified ? "success" : "warning"}>
                    {provider.verified ? "Verified" : "Pending"}
                  </Badge>
                  <Button
                    variant={provider.verified ? "secondary" : "primary"}
                    onClick={() => handleToggleVerification(provider.id, provider.verified)}
                  >
                    {provider.verified ? "Revoke" : "Approve & Verify"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <Badge tone="muted">Platform Health & Safety</Badge>
          <h2 className="text-xl font-semibold text-slate-900">Safety Policies</h2>
          <div className="space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl border border-slate-200 bg-[var(--color-surface-muted)] p-3">
              <p className="font-semibold text-slate-800">1. Verification Check</p>
              <p className="mt-1 text-xs text-slate-500">Verified providers get top search placement and verified badges across the app.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[var(--color-surface-muted)] p-3">
              <p className="font-semibold text-slate-800">2. Realtime Moderation</p>
              <p className="mt-1 text-xs text-slate-500">Suspended or unverified providers are hidden from featured carousels.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[var(--color-surface-muted)] p-3">
              <p className="font-semibold text-slate-800">3. Direct Contact Gate</p>
              <p className="mt-1 text-xs text-slate-500">Direct phone and WhatsApp details remain protected until a request is confirmed.</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
