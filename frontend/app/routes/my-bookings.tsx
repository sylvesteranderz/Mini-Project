import { useEffect, useState } from "react";
import { Link } from "react-router";

import { getWorkerById } from "~/api/catalog";
import { fetchUserBookings, updateBookingStatus } from "~/api/db/bookings";
import type { MarketplaceProvider } from "~/api/marketplace";
import type { Booking } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { formatDateTime, formatStatusLabel } from "~/utils/format";

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [providers, setProviders] = useState<Record<string, MarketplaceProvider | null>>({});
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const data = await fetchUserBookings("customer");
      setBookings(data);
      const uniqueWorkerIds = Array.from(new Set(data.map((booking) => booking.workerId)));
      const entries = await Promise.all(
        uniqueWorkerIds.map(async (id) => [id, await getWorkerById(id)] as const),
      );
      setProviders(Object.fromEntries(entries));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancelBooking = async (bookingId: string) => {
    if (!confirm("Are you sure you want to cancel this booking?")) {
      return;
    }
    setUpdatingId(bookingId);
    try {
      await updateBookingStatus(bookingId, "cancelled");
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b))
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <section className="space-y-6">
      <Card className="space-y-3">
        <Badge tone="muted">Bookings</Badge>
        <h1 className="text-3xl font-semibold text-slate-900">My bookings</h1>
        <p className="text-sm text-slate-600">Track upcoming jobs, review booking status, and jump back into chat when needed.</p>
      </Card>

      {loading ? (
        <Card className="p-8 text-center text-slate-500">
          <p className="text-sm">Loading your bookings...</p>
        </Card>
      ) : bookings.length > 0 ? (
        <div className="grid gap-4">
          {bookings.map((booking) => {
            const provider = providers[booking.workerId];
            const isCancelled = booking.status === "cancelled";
            const isCompleted = booking.status === "completed";

            return (
              <Card key={booking.id} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-slate-500">{formatStatusLabel(booking.status)}</p>
                    <h2 className="mt-1 text-xl font-semibold text-slate-900">{booking.serviceName ?? booking.category}</h2>
                  </div>
                  <Badge tone={booking.status === "confirmed" || isCompleted ? "success" : isCancelled ? "danger" : "warning"}>
                    {booking.status}
                  </Badge>
                </div>

                <div className="grid gap-3 md:grid-cols-4">
                  <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Provider</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{provider?.businessName ?? "Professional"}</p>
                  </div>
                  <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Schedule</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{booking.requestedTime}</p>
                  </div>
                  <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Created</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{formatDateTime(booking.createdAt)}</p>
                  </div>
                  <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Mode</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{booking.serviceMode ?? "appointment"}</p>
                  </div>
                </div>

                <p className="text-sm leading-6 text-slate-600">{booking.description}</p>

                <div className="flex flex-wrap gap-3">
                  <Link to={`/bookings/${booking.id}`}>
                    <Button>View details</Button>
                  </Link>
                  {!isCancelled && !isCompleted && (
                    <Button
                      variant="secondary"
                      disabled={updatingId === booking.id}
                      onClick={() => handleCancelBooking(booking.id)}
                    >
                      {updatingId === booking.id ? "Cancelling…" : "Cancel booking"}
                    </Button>
                  )}
                  <Link to={`/chat/${booking.id}`} className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
                    Message provider
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="space-y-3 text-center">
          <h2 className="text-2xl font-semibold text-slate-900">No bookings yet.</h2>
          <p className="text-sm text-slate-600">Search a provider and make your first booking to see it here.</p>
          <Link to="/search" className="inline-flex justify-center rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#11584f]">
            Find a professional
          </Link>
        </Card>
      )}
    </section>
  );
}
