import { getMarketplaceProviders } from "~/api/marketplace";
import { getBookingsForCurrentUser } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Card } from "~/components/common/Card";

export default function AdminRoute() {
  const providers = getMarketplaceProviders();
  const bookings = getBookingsForCurrentUser("all");

  const stats = [
    { label: "Total providers", value: String(providers.length) },
    { label: "Verified providers", value: String(providers.filter((provider) => provider.verified).length) },
    { label: "Total bookings", value: String(bookings.length) },
    { label: "Pending requests", value: String(bookings.filter((booking) => booking.status === "requested").length) },
  ];

  return (
    <section className="space-y-6">
      <Card className="space-y-3">
        <Badge tone="muted">Admin</Badge>
        <h1 className="text-3xl font-semibold text-slate-900">Platform administration</h1>
        <p className="text-sm text-slate-600">Review platform activity, verify providers, and keep the marketplace healthy.</p>
      </Card>

      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="space-y-2">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{stat.label}</p>
            <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <Badge tone="muted">Verification queue</Badge>
          <div className="space-y-3">
            {providers.map((provider) => (
              <div key={provider.id} className="flex items-center justify-between gap-3 rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                <div>
                  <p className="font-semibold text-slate-900">{provider.businessName}</p>
                  <p className="text-sm text-slate-600">{provider.category} · {provider.location}</p>
                </div>
                <Badge tone={provider.verified ? "success" : "warning"}>{provider.verified ? "Verified" : "Pending"}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <Badge tone="muted">Moderation</Badge>
          <p className="text-sm text-slate-600">This page is the first pass of the admin surface and can be extended with provider suspension, content review, and category management.</p>
        </Card>
      </div>
    </section>
  );
}
