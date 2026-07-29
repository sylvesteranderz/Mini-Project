import { Link, useParams } from "react-router";

import { getBookingById, getCurrentUser, getWorkerById } from "~/api/mockStore";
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
        <h1 className="text-3xl font-semibold text-white">Booking not found</h1>
        <p className="mt-2 text-sm text-slate-300">That booking does not exist yet in this local mock store.</p>
      </Card>
    );
  }

  const worker = getWorkerById(booking.workerId);
  const currentUser = getCurrentUser();
  const canRevealContact = booking.status !== "requested";
  const whatsappUrl = worker
    ? buildWhatsAppLink(
        worker.whatsappPhone,
        `Hi ${worker.name}, I have a LocalFix booking update for ${booking.description}.`,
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
        <h1 className="text-3xl font-semibold text-white">{booking.category}</h1>
        <p className="text-sm leading-6 text-slate-300">{booking.description}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Requested time</p>
            <p className="mt-1 text-sm text-white">{booking.requestedTime}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Created</p>
            <p className="mt-1 text-sm text-white">{formatDateTime(booking.createdAt)}</p>
          </div>
        </div>

        <BookingStatusGate
          status={booking.status}
          fallback={
            <Card className="border-amber-400/20 bg-amber-400/10 p-4">
              <Badge tone="warning">Contacts locked</Badge>
              <p className="mt-3 text-sm text-amber-50">
                WhatsApp and call reveal stay hidden until the worker confirms this request.
              </p>
            </Card>
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-cyan-400 px-4 py-3 text-center text-sm font-semibold text-slate-950"
            >
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${worker?.phone ?? ""}`}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Reveal phone number
            </a>
          </div>
        </BookingStatusGate>
      </Card>

      <Card className="space-y-4">
        <Badge tone="muted">Worker</Badge>
        <h2 className="text-xl font-semibold text-white">{worker?.name ?? "Unknown worker"}</h2>
        <p className="text-sm text-slate-300">{worker?.town ?? "Unknown town"}</p>
        {currentUser && (
          <Link to={`/chat/${booking.id}`} className="inline-flex rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950">
            Open booking chat
          </Link>
        )}
      </Card>
    </section>
  );
}