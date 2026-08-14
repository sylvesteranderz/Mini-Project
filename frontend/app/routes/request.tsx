import { useEffect, useMemo, useState } from "react";
import { ProtectedRoute } from "~/components/ProtectedRoute";
import { useNavigate, useParams } from "react-router";

import { getWorkerById } from "~/api/catalog";
import { insertBooking } from "~/api/db/bookings";
import { uploadJobAttachment } from "~/api/db/storage";
import type { MarketplaceProvider } from "~/api/marketplace";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { FileUpload } from "~/components/common/FileUpload";
import { Input } from "~/components/common/Input";
import { TextArea } from "~/components/common/TextArea";
import { formatCurrency } from "~/utils/format";

export default function RequestRoute() {
  return (
    <ProtectedRoute>
      <RequestPage />
    </ProtectedRoute>
  );
}

function RequestPage() {
  const { workerId } = useParams();
  const navigate = useNavigate();
  const [worker, setWorker] = useState<MarketplaceProvider | null>(null);
  const [isLoadingWorker, setIsLoadingWorker] = useState(true);
  const [serviceName, setServiceName] = useState("");
  const [requestedDate, setRequestedDate] = useState("");
  const [requestedTime, setRequestedTime] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!workerId) {
      setIsLoadingWorker(false);
      return;
    }
    setIsLoadingWorker(true);
    getWorkerById(workerId).then((result) => {
      if (!cancelled) {
        setWorker(result);
        setIsLoadingWorker(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [workerId]);

  useEffect(() => {
    if (worker) {
      setServiceName((prev) => prev || worker.services[0]?.name || "");
      setLocation((prev) => prev || worker.serviceArea || "");
    }
  }, [worker]);

  const selectedService = useMemo(
    () => worker?.services.find((service) => service.name === serviceName) ?? worker?.services[0],
    [serviceName, worker],
  );

  if (isLoadingWorker) {
    return (
      <Card>
        <p className="text-sm text-slate-500">Loading provider...</p>
      </Card>
    );
  }

  if (!worker) {
    return (
      <Card>
        <h1 className="text-3xl font-semibold text-slate-900">Provider not found</h1>
        <p className="mt-2 text-sm text-slate-600">We could not load the provider for this booking request.</p>
      </Card>
    );
  }

  const title = worker.serviceMode === "on-demand" ? "Request service" : "Book appointment";

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="muted">Step 1</Badge>
          <Badge tone="muted">Step 2</Badge>
          <Badge tone="muted">Step 3</Badge>
          <Badge tone="muted">Step 4</Badge>
          <Badge tone="muted">Step 5</Badge>
          <Badge tone="muted">Step 6</Badge>
        </div>

        <div>
          <Badge tone={worker.serviceMode === "on-demand" ? "warning" : "success"}>{worker.serviceMode}</Badge>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">{title}</h1>
          <p className="mt-2 text-sm text-slate-600">Choose a service, share your details, and confirm the request in a few steps.</p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {worker.services.map((service) => (
            <button
              key={service.name}
              type="button"
              onClick={() => setServiceName(service.name)}
              className={`rounded-[1.25rem] border p-4 text-left transition ${serviceName === service.name ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5" : "border-slate-200 bg-white hover:border-[var(--color-primary)]/30"}`}
            >
              <p className="text-sm font-semibold text-slate-900">{service.name}</p>
              <p className="mt-1 text-sm text-slate-600">{service.duration} · {formatCurrency(service.priceFrom)}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">{service.bookingType}</p>
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Preferred date" type="date" value={requestedDate} onChange={(event) => setRequestedDate(event.target.value)} />
          <Input label="Preferred time" type="time" value={requestedTime} onChange={(event) => setRequestedTime(event.target.value)} />
          <Input label="Your name" value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Ama Boateng" />
          <Input label="Phone number" value={contactNumber} onChange={(event) => setContactNumber(event.target.value)} placeholder="+233 24 400 0111" />
        </div>

        <Input
          label="Service location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder={worker.locationType === "provider location" ? worker.location : "Your address or area"}
        />

        <TextArea
          label={worker.serviceMode === "on-demand" ? "Describe the issue" : "Booking notes"}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder={worker.serviceMode === "on-demand" ? "What is wrong, what needs fixing, and what is urgent?" : "Any preferences, allergies, or timing notes?"}
        />

        <FileUpload
          label="Add job photo / issue image (optional)"
          hint="Upload a photo to help the provider prepare"
          onUpload={uploadJobAttachment}
          onFileUploaded={(url) => setPhotoUrl(url)}
        />

        {submitError && (
          <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {submitError}
          </p>
        )}

        <Button
          fullWidth
          disabled={isSubmitting}
          onClick={async () => {
            if (!selectedService || !requestedDate || !requestedTime) {
              setSubmitError("Please select a service and choose a preferred date and time.");
              return;
            }

            setIsSubmitting(true);
            setSubmitError(null);
            try {
              const booking = await insertBooking({
                workerId: worker.id,
                category: worker.category,
                serviceName: selectedService.name,
                serviceMode: worker.serviceMode === "both" ? "appointment" : worker.serviceMode,
                description: `${notes || selectedService.description} ${contactNumber ? `Contact: ${contactNumber}.` : ""}`.trim(),
                location,
                requestedTime: `${requestedDate} at ${requestedTime}`,
                attachmentUrls: photoUrl ? [photoUrl] : [],
              });
              navigate(`/bookings/${booking.id}`);
            } catch (err) {
              setSubmitError(err instanceof Error ? err.message : "Could not submit booking. Please try again.");
            } finally {
              setIsSubmitting(false);
            }
          }}
        >
          {isSubmitting ? "Submitting…" : (worker.serviceMode === "on-demand" ? "Request Service" : "Confirm Booking")}
        </Button>
      </Card>

      <Card className="space-y-4">
        <Badge tone={worker.availableToday ? "success" : "warning"}>{worker.availableToday ? "Available today" : "Next available later"}</Badge>
        <div className="flex items-start gap-4">
          <img src={worker.avatarUrl} alt={worker.name} className="h-16 w-16 rounded-2xl object-cover" />
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{worker.businessName}</h2>
            <p className="mt-1 text-sm text-slate-600">{worker.location}</p>
          </div>
        </div>

        {selectedService && (
          <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Selected service</p>
            <p className="mt-1 text-base font-semibold text-slate-900">{selectedService.name}</p>
            <p className="mt-2 text-sm text-slate-600">{selectedService.description}</p>
            <p className="mt-3 text-sm text-slate-600">{selectedService.duration} · {formatCurrency(selectedService.priceFrom)}</p>
          </div>
        )}

        <div className="grid gap-3 text-sm text-slate-600">
          <div className="rounded-[1.25rem] border border-slate-200 bg-white p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Booking policy</p>
            <p className="mt-2">Providers can confirm, reschedule, or reject requests. Double booking is blocked once a slot is confirmed.</p>
          </div>
          <div className="rounded-[1.25rem] border border-slate-200 bg-white p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Estimated price</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{selectedService ? formatCurrency(selectedService.priceFrom) : "-"}</p>
          </div>
        </div>
      </Card>
    </section>
  );
}
