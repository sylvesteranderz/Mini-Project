import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";

import { getCategories, searchProviders } from "~/api/catalog";
import type { MarketplaceSearchSort } from "~/api/marketplace";
import { Badge } from "~/components/common/Badge";
import { Card } from "~/components/common/Card";
import { Input } from "~/components/common/Input";
import { WorkerCard } from "~/components/worker/WorkerCard";

export default function Browse() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("query") ?? "");
  const [location, setLocation] = useState(searchParams.get("location") ?? "");
  const [categoryGroup, setCategoryGroup] = useState(searchParams.get("category") ?? "all");
  const [serviceMode, setServiceMode] = useState(searchParams.get("mode") ?? "all");
  const [sort, setSort] = useState<MarketplaceSearchSort>("recommended");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [availableOnly, setAvailableOnly] = useState(false);

  const workers = useMemo(() => {
    return searchProviders({
      query,
      location,
      categoryGroup,
      serviceMode: serviceMode as "all" | "appointment" | "on-demand" | "both",
      verifiedOnly,
      availableOnly,
      sort,
    });
  }, [availableOnly, categoryGroup, location, query, serviceMode, sort, verifiedOnly]);

  const categories = getCategories();

  return (
    <section className="space-y-6">
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
            Filters
          </button>
         
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategoryGroup("all")}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${categoryGroup === "all" ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-slate-200 bg-white text-slate-700 hover:border-[var(--color-primary)]/40"}`}
          >
            All services
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategoryGroup(item.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${categoryGroup === item.id ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-slate-200 bg-white text-slate-700 hover:border-[var(--color-primary)]/40"}`}
            >
              {item.title}
            </button>
            
          ))}
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Input label="Service" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Barber, plumber, cleaner..." />
          <Input label="Location" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Accra, Tema, Kumasi" />
          <label className="flex flex-col gap-2 text-sm text-slate-700">
            <span className="font-medium text-slate-700">Category</span>
            <select
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-[var(--color-primary)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
              value={categoryGroup}
              onChange={(event) => setCategoryGroup(event.target.value)}
            >
              <option value="all">All categories</option>
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm text-slate-700">
            <span className="font-medium text-slate-700">Sort</span>
            <select
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-[var(--color-primary)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
              value={sort}
              onChange={(event) => setSort(event.target.value as MarketplaceSearchSort)}
            >
              <option value="recommended">Recommended</option>
              <option value="highest-rated">Highest rated</option>
              <option value="most-reviewed">Most reviewed</option>
              <option value="closest">Closest</option>
              <option value="lowest-price">Lowest price</option>
              <option value="highest-price">Highest price</option>
            </select>
          </label>
        </div>
        </div>
      </Card>

      

      {workers.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {workers.map((worker) => (
            <WorkerCard key={worker.id} worker={worker} />
          ))}
        </div>
      ) : (
        <Card className="space-y-3 text-center">
          <h2 className="text-2xl font-semibold text-slate-900">Hmm, nobody nearby yet.</h2>
          <p className="text-sm text-slate-600">Try expanding the search area, switching category, or browsing all providers to find someone nearby.</p>
        </Card>
      )}
    </section>
  );
}