import { Link } from "react-router";

import { getWorkerById } from "~/api/catalog";
import { getBookingsForCurrentUser } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { formatDateTime, formatStatusLabel } from "~/utils/format";

export default function MyBookings() {
  const bookings = getBookingsForCurrentUser("customer");

  return (
    <section className="space-y-6">
      <Card className="space-y-3">
        <Badge tone="muted">Bookings</Badge>
        <h1 className="text-3xl font-semibold text-slate-900">My bookings</h1>
        <p className="text-sm text-slate-600">Track upcoming jobs, review booking status, and jump back into chat when needed.</p>
      </Card>

      {bookings.length > 0 ? (
        <div className="grid gap-4">
          {bookings.map((booking) => {
            const provider = getWorkerById(booking.workerId);
            return (
              <Card key={booking.id} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-slate-500">{formatStatusLabel(booking.status)}</p>
                    <h2 className="mt-1 text-xl font-semibold text-slate-900">{booking.serviceName ?? booking.category}</h2>
                  </div>
                  <Badge tone={booking.status === "confirmed" ? "success" : "warning"}>{booking.status}</Badge>
                </div>

                <div className="grid gap-3 md:grid-cols-4">
                  <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Provider</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{provider?.businessName ?? "Unknown provider"}</p>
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
                    <Button>View</Button>
                  </Link>
                  <Button variant="secondary">Reschedule</Button>
                  <Button variant="secondary">Cancel</Button>
                  <Link to={`/chat/${booking.id}`} className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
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
          <Link to="/search" className="inline-flex justify-center rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white">
            Find a professional
          </Link>
        </Card>
      )}
    </section>
  );
}
