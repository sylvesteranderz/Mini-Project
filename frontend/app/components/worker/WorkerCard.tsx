import { Link } from "react-router";
import { useEffect, useState } from "react";

import { isFavoriteProvider, toggleFavoriteProvider } from "~/api/favorites";
import type { MarketplaceProvider } from "~/api/marketplace";
import { Badge } from "~/components/common/Badge";
import { formatCurrency } from "~/utils/format";

type WorkerCardProps = {
  worker: MarketplaceProvider;
};

export function WorkerCard({ worker }: WorkerCardProps) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    setFavorite(isFavoriteProvider(worker.id));
  }, [worker.id]);

  const handleFavorite = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setFavorite(toggleFavoriteProvider(worker.id).includes(worker.id));
  };

  return (
    <Link
      to={`/worker/${worker.id}`}
      className="group block overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden p-3">
        <img
          src={worker.coverImage ?? worker.avatarUrl}
          alt={worker.name}
          className="h-full w-full rounded-[1.15rem] object-cover"
        />
        <div className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-slate-700 backdrop-blur">
          {worker.verified ? "Verified" : "Trusted"}
        </div>
        <button
          type="button"
          onClick={handleFavorite}
          aria-pressed={favorite}
          aria-label={favorite ? "Remove from favorites" : "Save to favorites"}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border transition ${favorite ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-white/70 bg-white/85 text-slate-700 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"}`}
        >
          <span className="text-lg">{favorite ? "♥" : "♡"}</span>
        </button>
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-full bg-slate-900/85 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
          <span>{worker.featured ? "Featured" : "Available"}</span>
          <span className="text-[10px] font-medium normal-case tracking-[0.06em] text-slate-200">View profile</span>
        </div>
      </div>

      <div className="space-y-3 px-4 pb-4 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-slate-900">{worker.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{worker.category}</p>
          </div>
          {worker.verified ? <Badge tone="success">Verified</Badge> : null}
        </div>

        <div className="flex items-center gap-1 text-sm font-medium text-slate-700">
          <span className="text-amber-500">★</span>
          <span>{worker.ratingAverage.toFixed(worker.ratingAverage % 1 === 0 ? 0 : 2)} · {worker.ratingCount}+ reviews</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span>📍 {worker.location}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {worker.availableToday ? <Badge tone="success">Available today</Badge> : <Badge tone="muted">Usually available</Badge>}
          <Badge tone="muted">{worker.distanceKm.toFixed(1)}km away</Badge>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-sm">
          <span className="text-slate-500">Starting from</span>
          <span className="font-semibold text-slate-900">{formatCurrency(worker.startingPrice)}</span>
        </div>
      </div>
    </Link>
  );
}