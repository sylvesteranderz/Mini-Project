import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ProtectedRoute } from "~/components/ProtectedRoute";

import { fetchUserBookings, updateBookingStatus } from "~/api/db/bookings";
import type { Booking } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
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
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const data = await fetchUserBookings("worker");
      setBookings(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleStatusChange = async (bookingId: string, status: "confirmed" | "completed" | "cancelled") => {
    setUpdatingId(bookingId);
    try {
      await updateBookingStatus(bookingId, status);
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
      );
    } finally {
      setUpdatingId(null);
    }
  };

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
        <h1 className="text-3xl font-semibold text-slate-900">Welcome, {user?.name ?? "Provider"}</h1>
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
          <div className="flex items-center justify-between">
            <Badge tone="muted">Upcoming work</Badge>
            <Button variant="secondary" onClick={loadBookings} disabled={loading}>
              {loading ? "Refreshing…" : "Refresh"}
            </Button>
          </div>

          {bookings.length > 0 ? (
            <div className="space-y-3">
              {bookings.map((booking) => (
                <div key={booking.id} className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{booking.serviceName ?? booking.category}</p>
                      <p className="mt-1 text-sm text-slate-600">{booking.requestedTime}</p>
                    </div>
                    <Badge tone={booking.status === "confirmed" || booking.status === "completed" ? "success" : booking.status === "cancelled" ? "danger" : "warning"}>
                      {formatStatusLabel(booking.status)}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-600">{booking.description}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Updated {formatDateTime(booking.updatedAt)}</p>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200/60">
                    <Link to={`/bookings/${booking.id}`}>
                      <Button variant="secondary">View details</Button>
                    </Link>
                    {booking.status === "requested" && (
                      <Button
                        disabled={updatingId === booking.id}
                        onClick={() => handleStatusChange(booking.id, "confirmed")}
                      >
                        Confirm
                      </Button>
                    )}
                    {booking.status === "confirmed" && (
                      <Button
                        disabled={updatingId === booking.id}
                        onClick={() => handleStatusChange(booking.id, "completed")}
                      >
                        Complete
                      </Button>
                    )}
                    <Link to={`/chat/${booking.id}`} className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[var(--color-primary)]">
                      Chat
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No incoming bookings yet. Your listings will appear here when clients book your services.</p>
          )}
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
            <div className="space-y-3">
              <p className="text-sm text-slate-600">Complete provider onboarding to unlock your business profile.</p>
              <Link to="/onboarding/worker" className="inline-flex rounded-full bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white">
                Complete profile setup
              </Link>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
