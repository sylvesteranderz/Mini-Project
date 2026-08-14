import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import { getWorkerById } from "~/api/catalog";
import type { MarketplaceProvider } from "~/api/marketplace";
import { Badge } from "~/components/common/Badge";
import { Card } from "~/components/common/Card";
import { formatCurrency } from "~/utils/format";

export default function WorkerProfileRoute() {
  const { workerId } = useParams();
  const [worker, setWorker] = useState<MarketplaceProvider | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    if (!workerId) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    getWorkerById(workerId).then((result) => {
      if (!cancelled) {
        setWorker(result);
        setIsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [workerId]);

  if (isLoading) {
    return (
      <Card>
        <p className="text-sm text-slate-500">Loading provider profile...</p>
      </Card>
    );
  }

  if (!worker) {
    return (
      <Card>
        <h1 className="text-2xl font-semibold text-slate-900">Professional not found</h1>
        <p className="mt-2 text-sm text-slate-600">The provider profile you requested does not exist yet.</p>
        <Link to="/search" className="mt-4 inline-flex rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white">
          Back to search
        </Link>
      </Card>
    );
  }

  const primaryService = worker.services[0];

  return (
    <section className="space-y-6">
      <Card className="overflow-hidden p-0">
        <div className="relative min-h-[280px] bg-slate-100">
          <img src={worker.coverImage} alt={worker.businessName} className="h-64 w-full object-cover md:h-72" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="success">{worker.verified ? "Verified" : "Pending verification"}</Badge>
              {worker.featured && <Badge tone="muted">Featured</Badge>}
              <Badge tone="muted">{worker.serviceMode}</Badge>
            </div>
            <h1 className="mt-3 text-3xl font-semibold">{worker.businessName}</h1>
            <p className="mt-1 text-sm text-white/80">{worker.name} · {worker.location}</p>
          </div>
        </div>
        <div className="grid gap-4 border-t border-slate-200 p-6 md:grid-cols-[auto_1fr] md:items-center">
          <img src={worker.avatarUrl} alt={worker.name} className="h-20 w-20 rounded-3xl object-cover ring-4 ring-white" />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Provider profile</p>
              <h2 className="text-2xl font-semibold text-slate-900">{worker.name}</h2>
              <p className="mt-1 text-sm text-slate-600">{worker.about}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="muted">{worker.ratingAverage.toFixed(1)} rating</Badge>
              <Badge tone="muted">{worker.ratingCount} reviews</Badge>
              <Badge tone="muted">{worker.responseTime} response</Badge>
              <Badge tone="muted">{worker.yearsExperience} years</Badge>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <Card>
            <Badge tone="muted">Services</Badge>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {worker.services.map((service) => (
                <article key={service.name} className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">{service.name}</h3>
                      <p className="mt-2 text-sm text-slate-600">{service.description}</p>
                    </div>
                    <Badge tone="success">{service.bookingType}</Badge>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                    <span>{service.duration}</span>
                    <span className="font-semibold text-slate-900">From {formatCurrency(service.priceFrom)}</span>
                  </div>
                </article>
              ))}
            </div>
          </Card>

          <Card>
            <Badge tone="muted">Availability</Badge>
            {worker.availability.length > 0 ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {worker.availability.map((slot) => (
                  <div key={`${slot.day}-${slot.hours}`} className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                    <p className="text-sm font-semibold text-slate-900">{slot.day}</p>
                    <p className="mt-1 text-sm text-slate-600">{slot.hours}</p>
                    {slot.status && <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">{slot.status}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-600">
                This provider hasn't listed specific hours yet — reach out to confirm availability.
              </p>
            )}
          </Card>

          <Card>
            <Badge tone="muted">Gallery</Badge>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {worker.gallery.map((item) => (
                <article key={item.id} className="overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white">
                  <img src={item.url} alt={item.caption} className="h-48 w-full object-cover" />
                  <p className="p-4 text-sm text-slate-600">{item.caption}</p>
                </article>
              ))}
            </div>
          </Card>

          <Card>
            <Badge tone="muted">Reviews</Badge>
            <div className="mt-4 space-y-3">
              {worker.reviews.map((review) => (
                <article key={review.id} className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-900">{review.author}</p>
                    <Badge tone="success">{review.rating} stars</Badge>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">{review.date}</p>
                </article>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="space-y-4">
            <Badge tone={worker.availableToday ? "success" : "warning"}>
              {worker.availableToday ? "Available today" : "Not available today"}
            </Badge>
            <h2 className="text-xl font-semibold text-slate-900">Book or request this provider</h2>
            <p className="text-sm leading-6 text-slate-600">
              {worker.serviceMode === "appointment"
                ? "Choose a service and pick an appointment slot."
                : worker.serviceMode === "on-demand"
                  ? "Describe the job and share your location for a service request."
                  : "This provider supports both appointment booking and on-demand requests."}
            </p>
            <div className="grid gap-3">
              <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Starting price</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{formatCurrency(worker.startingPrice)}</p>
              </div>
              <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Service area</p>
                <p className="mt-1 text-sm text-slate-600">{worker.serviceArea}</p>
              </div>
            </div>

            <div className="grid gap-3">
              <Link
                to={`/booking/new/${worker.id}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(19,111,99,0.16)] transition duration-200 hover:translate-y-[-1px] hover:bg-[#11584f] focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]/60 active:scale-[0.98]"
              >
                {worker.serviceMode === "on-demand" ? "Request service" : "Book now"}
              </Link>
              <Link to={`/search?category=${worker.categoryGroup}`} className="inline-flex justify-center rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
                Find similar providers
              </Link>
            </div>
          </Card>

          <Card>
            <Badge tone="muted">Services snapshot</Badge>
            <div className="mt-4 space-y-3">
              {primaryService && (
                <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                  <p className="text-sm font-semibold text-slate-900">{primaryService.name}</p>
                  <p className="mt-1 text-sm text-slate-600">{primaryService.duration} · {formatCurrency(primaryService.priceFrom)}</p>
                  <p className="mt-2 text-sm text-slate-600">{primaryService.description}</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}