import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import { getCategories, searchProviders } from "~/api/catalog";
import type { MarketplaceProvider, MarketplaceSearchSort } from "~/api/marketplace";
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
  const [workers, setWorkers] = useState<MarketplaceProvider[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [categories, setCategories] = useState<Awaited<ReturnType<typeof getCategories>>>([]);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    searchProviders({
      query,
      location,
      categoryGroup,
      serviceMode: serviceMode as "all" | "appointment" | "on-demand" | "both",
      verifiedOnly,
      availableOnly,
      sort,
    }).then((result) => {
      if (!cancelled) {
        setWorkers(result);
        setIsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [availableOnly, categoryGroup, location, query, serviceMode, sort, verifiedOnly]);

  useEffect(() => {
    let cancelled = false;
    getCategories().then((result) => {
      if (!cancelled) setCategories(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="space-y-6">
      <Card className="space-y-5">
        {/* Category Pills Header */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategoryGroup("all")}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              categoryGroup === "all"
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-[var(--color-primary)]/40"
            }`}
          >
            All services
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategoryGroup(item.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                categoryGroup === item.id
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[var(--color-primary)]/40"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Search & Filter Inputs Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="Search service"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Barber, plumber, cleaner..."
          />
          <Input
            label="Location"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Accra, Tema, Kumasi..."
          />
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
            <span className="font-medium text-slate-700">Sort by</span>
            <select
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-[var(--color-primary)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
              value={sort}
              onChange={(event) => setSort(event.target.value as MarketplaceSearchSort)}
            >
              <option value="recommended">Recommended</option>
              <option value="highest-rated">Highest rated</option>
              <option value="most-reviewed">Most reviewed</option>
              <option value="closest">Closest distance</option>
              <option value="lowest-price">Lowest price</option>
              <option value="highest-price">Highest price</option>
            </select>
          </label>
        </div>

        {/* Quick Filter Toggles */}
        <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setVerifiedOnly(!verifiedOnly)}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              verifiedOnly
                ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            ✓ Verified Only
          </button>
          <button
            type="button"
            onClick={() => setAvailableOnly(!availableOnly)}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              availableOnly
                ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            ⚡ Available Today
          </button>
          {(query || location || categoryGroup !== "all" || verifiedOnly || availableOnly) && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setLocation("");
                setCategoryGroup("all");
                setVerifiedOnly(false);
                setAvailableOnly(false);
                setSort("recommended");
              }}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline ml-auto"
            >
              Reset filters
            </button>
          )}
        </div>
      </Card>

      {/* Results Header */}
      <div className="flex items-center justify-between px-1">
        <p className="text-sm font-semibold text-slate-700">
          Showing <span className="text-[var(--color-primary)] font-bold">{workers.length}</span> professionals
        </p>
      </div>

      {/* Workers Grid */}
      {isLoading ? (
        <Card className="p-8 text-center text-slate-500">
          <p className="text-sm">Loading professionals...</p>
        </Card>
      ) : workers.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {workers.map((worker) => (
            <WorkerCard key={worker.id} worker={worker} />
          ))}
        </div>
      ) : (
        <Card className="space-y-3 text-center py-12">
          <h2 className="text-2xl font-semibold text-slate-900">No professionals match your search</h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Try adjusting your search terms, changing the location, or resetting filters to explore all available experts.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setLocation("");
              setCategoryGroup("all");
              setVerifiedOnly(false);
              setAvailableOnly(false);
            }}
            className="inline-flex rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#11584f]"
          >
            View all professionals
          </button>
        </Card>
      )}
    </section>
  );
}