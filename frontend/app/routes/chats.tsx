import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router";

import { fetchBookingById } from "~/api/db/bookings";
import {
  fetchMessagesForBooking,
  insertMessage,
  subscribeToBookingMessages,
} from "~/api/db/messages";
import type { Booking, Message } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { Input } from "~/components/common/Input";
import { useAuth } from "~/hooks/useAuth";
import { formatDateTime } from "~/utils/format";

export default function Chat() {
  const { bookingId } = useParams();
  const { user } = useAuth();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [sendError, setSendError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = useCallback(async () => {
    if (!bookingId) return;
    setIsLoading(true);
    try {
      const [fetchedBooking, fetchedMessages] = await Promise.all([
        fetchBookingById(bookingId),
        fetchMessagesForBooking(bookingId),
      ]);
      setBooking(fetchedBooking);
      setMessages(fetchedMessages);
    } finally {
      setIsLoading(false);
    }
  }, [bookingId]);

  useEffect(() => {
    loadData();

    if (bookingId) {
      const unsubscribe = subscribeToBookingMessages(bookingId, (newMsg) => {
        setMessages((prev) => {
          if (prev.some((m) => m.id === newMsg.id)) return prev;
          return [...prev, newMsg];
        });
      });
      return () => {
        unsubscribe();
      };
    }
  }, [bookingId, loadData]);

  if (isLoading && !booking) {
    return (
      <Card>
        <p className="text-sm text-slate-500">Loading conversation...</p>
      </Card>
    );
  }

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

        <div className="max-h-96 space-y-3 overflow-y-auto">
          {messages.length > 0 ? (
            messages.map((item) => {
              const isSender = item.senderId === user?.id || item.senderId === booking.customerId;
              return (
                <article key={item.id} className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                  <p className="text-sm font-semibold text-slate-900">{isSender ? "You" : "Provider"}</p>
                  <p className="mt-2 text-sm text-slate-600">{item.text ?? "Attachment shared"}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">{formatDateTime(item.sentAt)}</p>
                </article>
              );
            })
          ) : (
            <p className="text-sm text-slate-600">No messages yet. Send the first update.</p>
          )}
        </div>

        <div className="space-y-3">
          <Input
            label="New message"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (sendError) setSendError(null);
            }}
            placeholder="Ask a question or share an update"
          />
          {sendError && (
            <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {sendError}
            </p>
          )}
          <Button
            fullWidth
            disabled={isSending}
            onClick={async () => {
              if (!bookingId || !message.trim()) return;
              setIsSending(true);
              setSendError(null);
              try {
                const newMsg = await insertMessage({ bookingId, text: message.trim() });
                setMessage("");
                setMessages((prev) => {
                  if (prev.some((m) => m.id === newMsg.id)) return prev;
                  return [...prev, newMsg];
                });
              } catch (err) {
                setSendError(err instanceof Error ? err.message : "Failed to send message. Please try again.");
              } finally {
                setIsSending(false);
              }
            }}
          >
            {isSending ? "Sending…" : "Send message"}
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
