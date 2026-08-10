import { useMemo, useState } from "react";
import { useParams } from "react-router";

import { getBookingById, getMessagesForBooking, sendMessage } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { Input } from "~/components/common/Input";
import { formatDateTime } from "~/utils/format";

export default function Chat() {
  const { bookingId } = useParams();
  const booking = bookingId ? getBookingById(bookingId) : null;
  const [message, setMessage] = useState("");
  const messages = useMemo(() => (bookingId ? getMessagesForBooking(bookingId) : []), [bookingId]);

  if (!booking) {
    return (
      <Card>
        <h1 className="text-3xl font-semibold text-slate-900">Conversation not found</h1>
        <p className="mt-2 text-sm text-slate-600">We could not load the booking conversation.</p>
      </Card>
    );
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="muted">Messages</Badge>
          <Badge tone={booking.status === "confirmed" ? "success" : "warning"}>{booking.status}</Badge>
        </div>
        <h1 className="text-3xl font-semibold text-slate-900">Booking chat</h1>
        <p className="text-sm text-slate-600">Keep booking context and provider communication in one place.</p>

        <div className="space-y-3">
          {messages.length > 0 ? (
            messages.map((item) => (
              <article key={item.id} className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                <p className="text-sm font-semibold text-slate-900">{item.senderId === booking.customerId ? "You" : "Provider"}</p>
                <p className="mt-2 text-sm text-slate-600">{item.text ?? "Attachment shared"}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">{formatDateTime(item.sentAt)}</p>
              </article>
            ))
          ) : (
            <p className="text-sm text-slate-600">No messages yet. Send the first update.</p>
          )}
        </div>

        <div className="space-y-3">
          <Input label="New message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask a question or share an update" />
          <Button
            fullWidth
            onClick={async () => {
              if (!bookingId || !message.trim()) {
                return;
              }
              await sendMessage({ bookingId, text: message.trim() });
              setMessage("");
            }}
          >
            Send message
          </Button>
        </div>
      </Card>

      <Card className="space-y-4">
        <Badge tone="muted">Booking context</Badge>
        <h2 className="text-xl font-semibold text-slate-900">{booking.serviceName ?? booking.category}</h2>
        <p className="text-sm text-slate-600">{booking.description}</p>
        <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Requested time</p>
          <p className="mt-1 text-sm text-slate-900">{booking.requestedTime}</p>
        </div>
      </Card>
    </section>
  );
}
