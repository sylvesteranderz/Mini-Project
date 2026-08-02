import { ProtectedRoute } from "~/components/ProtectedRoute";

import { getBookingsForCurrentUser } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Card } from "~/components/common/Card";
import { useAuth } from "~/hooks/useAuth";
import { formatDateTime, formatStatusLabel } from "~/utils/format";

export default function ProviderDashboardRoute() {
  return (
    <ProtectedRoute roles={["worker"]}>
      <ProviderDashboardPage />
    </ProtectedRoute>
  );
}

function ProviderDashboardPage() {
  const { user, workerProfile } = useAuth();
  const bookings = getBookingsForCurrentUser("worker");

  const stats = [
    { label: "Today's bookings", value: String(bookings.filter((booking) => booking.status !== "cancelled").length) },
    { label: "Upcoming appointments", value: String(bookings.filter((booking) => booking.status === "confirmed").length) },
    { label: "Pending requests", value: String(bookings.filter((booking) => booking.status === "requested").length) },
    { label: "Completed services", value: String(bookings.filter((booking) => booking.status === "completed").length) },
  ];

  return (
    <section className="space-y-6">
      <Card className="space-y-3">
        <Badge tone="muted">Provider dashboard</Badge>
        <h1 className="text-3xl font-semibold text-slate-900">Welcome, {user?.name ?? "provider"}</h1>
        <p className="text-sm text-slate-600">Monitor your requests, keep your calendar clear, and respond quickly to new bookings.</p>
      </Card>

      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="space-y-2">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{stat.label}</p>
            <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="space-y-4">
          <Badge tone="muted">Upcoming work</Badge>
          <div className="space-y-3">
            {bookings.slice(0, 5).map((booking) => (
              <div key={booking.id} className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{booking.serviceName ?? booking.category}</p>
                    <p className="mt-1 text-sm text-slate-600">{booking.requestedTime}</p>
                  </div>
                  <Badge tone={booking.status === "confirmed" ? "success" : "warning"}>{formatStatusLabel(booking.status)}</Badge>
                </div>
                <p className="mt-3 text-sm text-slate-600">{booking.description}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">Updated {formatDateTime(booking.updatedAt)}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <Badge tone="muted">Business profile</Badge>
          {workerProfile ? (
            <>
              <p className="text-xl font-semibold text-slate-900">{workerProfile.category}</p>
              <p className="text-sm text-slate-600">{workerProfile.bio}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Location</p>
                  <p className="mt-1 text-sm text-slate-900">{workerProfile.serviceArea.town}</p>
                </div>
                <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Radius</p>
                  <p className="mt-1 text-sm text-slate-900">{workerProfile.serviceArea.radiusKm} km</p>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-600">Complete provider onboarding to unlock your business profile.</p>
          )}
        </Card>
      </div>
    </section>
  );
}
