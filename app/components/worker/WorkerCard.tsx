import { Link } from "react-router";

import type { DemoWorker } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Card } from "~/components/common/Card";
import { formatCurrency } from "~/utils/format";

type WorkerCardProps = {
  worker: DemoWorker;
};

export function WorkerCard({ worker }: WorkerCardProps) {
  return (
    <Card className="h-full transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(31,41,55,0.1)]">
      <div className="flex items-start gap-4">
        <img
          src={worker.avatarUrl}
          alt={worker.name}
          className="h-16 w-16 rounded-2xl object-cover ring-4 ring-white transition duration-200 hover:scale-[1.02]"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-lg font-semibold text-slate-900">{worker.name}</h3>
            {worker.verificationStatus === "verified" ? (
              <Badge tone="success">Verified</Badge>
            ) : (
              <Badge tone="warning">{worker.verificationStatus}</Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-600 capitalize">
            {worker.category} · {worker.town}
          </p>
          <p className="mt-2 text-sm text-slate-600">{worker.bio}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-sm text-slate-600">
        <span>
          {worker.ratingAverage.toFixed(1)} rating · {worker.ratingCount} reviews
        </span>
        <span className="font-semibold text-slate-900">From {formatCurrency(worker.priceFrom)}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {worker.availableToday && <Badge tone="success">Available today</Badge>}
        <Badge tone="muted">{worker.radiusKm}km radius</Badge>
      </div>

      <div className="mt-5 flex gap-3">
        <Link
          to={`/worker/${worker.id}`}
          className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-[var(--color-surface-muted)]"
        >
          View profile
        </Link>
        <Link
          to={`/booking/new/${worker.id}`}
          className="inline-flex flex-1 items-center justify-center rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white"
        >
          Book now
        </Link>
      </div>
    </Card>
  );
}