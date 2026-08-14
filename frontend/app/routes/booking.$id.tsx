import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import { getWorkerById } from "~/api/catalog";
import { fetchBookingById, updateBookingStatus } from "~/api/db/bookings";
import type { MarketplaceProvider } from "~/api/marketplace";
import type { Booking } from "~/api/mockStore";
import { fetchReviewFor, submitReview, type Review } from "~/api/reviews";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { TextArea } from "~/components/common/TextArea";
import { BookingStatusGate } from "~/components/BookingStatusGate";
import { useAuth } from "~/hooks/useAuth";
import { buildWhatsAppLink } from "~/utils/buildWhatsAppLink";
import { formatDateTime, formatStatusLabel } from "~/utils/format";

export default function BookingDetailRoute() {
  const { id } = useParams();
  const { user } = useAuth();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [worker, setWorker] = useState<MarketplaceProvider | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [existingReview, setExistingReview] = useState<Review | null>(null);
  const [isLoadingReview, setIsLoadingReview] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      setLoading(true);
      fetchBookingById(id).then((data) => {
        setBooking(data);
        setLoading(false);
      });
    }
  }, [id]);

  useEffect(() => {
    let cancelled = false;
    if (!booking) {
      return;
    }
    getWorkerById(booking.workerId).then((result) => {
      if (!cancelled) setWorker(result);
    });
    return () => {
      cancelled = true;
    };
  }, [booking?.workerId]);

  useEffect(() => {
    let cancelled = false;
    if (!booking || booking.status !== "completed" || !user || user.id !== booking.customerId) {
      return;
    }
    setIsLoadingReview(true);
    fetchReviewFor(booking.workerId, user.id).then((result) => {
      if (!cancelled) {
        setExistingReview(result);
        setIsLoadingReview(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [booking?.status, booking?.workerId, booking?.customerId, user?.id]);

  if (loading && !booking) {
    return (
      <Card>
        <p className="text-sm text-slate-500">Loading booking details...</p>
      </Card>
    );
  }

  if (!booking) {
    return (
      <Card>
        <h1 className="text-3xl font-semibold text-slate-900">Booking not found</h1>
        <p className="mt-2 text-sm text-slate-600">That booking does not exist yet.</p>
        <Link to="/bookings" className="mt-4 inline-flex text-sm font-semibold text-[var(--color-primary)]">
          Back to my bookings
        </Link>
      </Card>
    );
  }

  const whatsappUrl = worker
    ? buildWhatsAppLink(
        worker.phone,
        `Hi ${worker.name}, I have a LocalFix booking update for ${booking.description}.`,
      )
    : "#";

  const isWorker = user?.id === booking.workerId;
  const isCustomer = user?.id === booking.customerId;

  const handleStatusChange = async (newStatus: "confirmed" | "cancelled" | "completed") => {
    setStatusUpdating(true);
    await updateBookingStatus(booking.id, newStatus);
    setBooking((prev) => (prev ? { ...prev, status: newStatus } : null));
    setStatusUpdating(false);
  };

  const handleSubmitReview = async () => {
    if (!reviewComment.trim()) {
      setReviewError("Please write a short comment about your experience.");
      return;
    }
    setIsSubmittingReview(true);
    setReviewError(null);
    try {
      const review = await submitReview({
        workerId: booking.workerId,
        rating: reviewRating,
        comment: reviewComment.trim(),
      });
      setExistingReview(review);
    } catch (err) {
      setReviewError(err instanceof Error ? err.message : "Could not submit your review. Please try again.");
    } finally {
      setIsSubmittingReview(false);
    }
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="muted">Booking details</Badge>
          <Badge tone={booking.status === "confirmed" || booking.status === "completed" ? "success" : "warning"}>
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

        {/* Action Controls for Customer / Provider */}
        <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-4">
          {booking.status === "requested" && isWorker && (
            <Button
              disabled={statusUpdating}
              onClick={() => handleStatusChange("confirmed")}
            >
              Confirm request
            </Button>
          )}

          {booking.status === "confirmed" && isWorker && (
            <Button
              disabled={statusUpdating}
              onClick={() => handleStatusChange("completed")}
            >
              Mark completed
            </Button>
          )}

          {booking.status !== "cancelled" && booking.status !== "completed" && (isCustomer || isWorker) && (
            <Button
              variant="secondary"
              disabled={statusUpdating}
              onClick={() => handleStatusChange("cancelled")}
            >
              Cancel booking
            </Button>
          )}
        </div>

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
              className="rounded-full bg-[var(--color-primary)] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#11584f]"
            >
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${worker?.phone ?? ""}`}
              className="rounded-full border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Reveal phone number
            </a>
          </div>
        </BookingStatusGate>
      </Card>

      <div className="space-y-6">
        <Card className="space-y-4">
          <Badge tone="muted">Provider</Badge>
          <h2 className="text-xl font-semibold text-slate-900">{worker?.name ?? "Professional"}</h2>
          <p className="text-sm text-slate-600">{worker?.location ?? "Ghana"}</p>
          <Link to={`/chat/${booking.id}`} className="inline-flex w-full justify-center rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#11584f]">
            Open booking chat
          </Link>
        </Card>

        {booking.status === "completed" && isCustomer && (
          <Card className="space-y-4">
            <Badge tone="muted">Your review</Badge>
            {isLoadingReview ? (
              <p className="text-sm text-slate-500">Checking for your review...</p>
            ) : existingReview ? (
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-lg">
                  <span className="text-amber-500">{"★".repeat(existingReview.rating)}</span>
                  <span className="text-slate-300">{"★".repeat(5 - existingReview.rating)}</span>
                </div>
                <p className="text-sm text-slate-600">{existingReview.comment}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                  Submitted {formatDateTime(existingReview.createdAt)}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-slate-600">How was your experience with {worker?.name ?? "this provider"}?</p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      aria-label={`${star} star${star > 1 ? "s" : ""}`}
                      className={`text-2xl leading-none transition ${star <= reviewRating ? "text-amber-500" : "text-slate-300 hover:text-amber-300"}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <TextArea
                  label="Your review"
                  value={reviewComment}
                  onChange={(event) => {
                    setReviewComment(event.target.value);
                    setReviewError(null);
                  }}
                  placeholder="What was it like working with this provider?"
                />
                {reviewError && (
                  <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {reviewError}
                  </p>
                )}
                <Button fullWidth disabled={isSubmittingReview} onClick={handleSubmitReview}>
                  {isSubmittingReview ? "Submitting…" : "Submit review"}
                </Button>
              </div>
            )}
          </Card>
        )}
      </div>
    </section>
  );
}