import { Link, useParams } from "react-router";

import { getWorkerById } from "~/api/catalog";
import { getBookingById, getCurrentUser } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Card } from "~/components/common/Card";
import { BookingStatusGate } from "~/components/BookingStatusGate";
import { buildWhatsAppLink } from "~/utils/buildWhatsAppLink";
import { formatDateTime, formatStatusLabel } from "~/utils/format";

export default function BookingDetailRoute() {
  const { id } = useParams();
  const booking = id ? getBookingById(id) : null;

  if (!booking) {
    return (
      <Card>
        <h1 className="text-3xl font-semibold text-slate-900">Booking not found</h1>
        <p className="mt-2 text-sm text-slate-600">That booking does not exist yet in this local mock store.</p>
      </Card>
    );
  }

  const worker = getWorkerById(booking.workerId);
  const currentUser = getCurrentUser();
  const whatsappUrl = worker
    ? buildWhatsAppLink(
        worker.phone,
        `Hi ${worker.name}, I have a ServLink booking update for ${booking.description}.`,
      )
    : "#";

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="muted">Booking details</Badge>
          <Badge tone={booking.status === "confirmed" ? "success" : "warning"}>
            {formatStatusLabel(booking.status)}
          </Badge>
        </div>
        <h1 className="text-3xl font-semibold text-slate-900">{booking.serviceName ?? booking.category}</h1>
        <p className="text-sm leading-6 text-slate-600">{booking.description}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Requested time</p>
            <p className="mt-1 text-sm text-slate-900">{booking.requestedTime}</p>
          </div>
          <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Created</p>
            <p className="mt-1 text-sm text-slate-900">{formatDateTime(booking.createdAt)}</p>
          </div>
        </div>
        {booking.location && (
          <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Location</p>
            <p className="mt-1 text-sm text-slate-900">{booking.location}</p>
          </div>
        )}

        <BookingStatusGate
          status={booking.status}
          fallback={
            <Card className="border-amber-400/20 bg-amber-50 p-4">
              <Badge tone="warning">Contacts locked</Badge>
              <p className="mt-3 text-sm text-amber-900">
                WhatsApp and call reveal stay hidden until the provider confirms this request.
              </p>
            </Card>
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[var(--color-primary)] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${worker?.phone ?? ""}`}
              className="rounded-full border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700"
            >
              Reveal phone number
            </a>
          </div>
        </BookingStatusGate>
      </Card>

      <Card className="space-y-4">
        <Badge tone="muted">Worker</Badge>
        <h2 className="text-xl font-semibold text-slate-900">{worker?.name ?? "Unknown provider"}</h2>
        <p className="text-sm text-slate-600">{worker?.location ?? "Unknown location"}</p>
        {currentUser && (
          <Link to={`/chat/${booking.id}`} className="inline-flex rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white">
            Open booking chat
          </Link>
        )}
      </Card>
    </section>
  );
}