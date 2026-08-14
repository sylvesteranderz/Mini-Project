import { useEffect, useState } from "react";
import { Link } from "react-router";

import { getFavoriteProviders } from "~/api/favorites";
import type { MarketplaceProvider } from "~/api/marketplace";
import { Badge } from "~/components/common/Badge";
import { Card } from "~/components/common/Card";
import { WorkerCard } from "~/components/worker/WorkerCard";

export default function FavoritesRoute() {
  const [favorites, setFavorites] = useState<MarketplaceProvider[]>([]);

  useEffect(() => {
    let cancelled = false;
    getFavoriteProviders().then((result) => {
      if (!cancelled) setFavorites(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="space-y-6">
      <Card className="space-y-3">
        <Badge tone="muted">Favorites</Badge>
        <h1 className="text-3xl font-semibold text-slate-900">Saved professionals</h1>
        <p className="text-sm text-slate-600">Keep trusted providers in one place and jump straight back to booking when you need them.</p>
      </Card>

      {favorites.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {favorites.map((provider) => (
            <WorkerCard key={provider.id} worker={provider} />
          ))}
        </div>
      ) : (
        <Card className="space-y-3 text-center">
          <h2 className="text-2xl font-semibold text-slate-900">No saved professionals yet.</h2>
          <p className="text-sm text-slate-600">Tap the heart icon on a provider card to add them here.</p>
          <Link to="/search" className="inline-flex justify-center rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white">
            Discover providers
          </Link>
        </Card>
      )}
    </section>
  );
}
