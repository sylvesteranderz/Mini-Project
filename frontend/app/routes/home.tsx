import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

import { getCategories, getDemoWorkers } from "~/api/catalog";
import { getFavoriteProviderIds, toggleFavoriteProvider } from "~/api/favorites";
import type { MarketplaceProvider } from "~/api/marketplace";
import { BrandMark } from "~/components/common/BrandMark";
import { Badge } from "~/components/common/Badge";
import { Card } from "~/components/common/Card";
import { useAuth } from "~/hooks/useAuth";
import { Welcome } from "~/welcome/welcome";

const categoryIcons: Record<string, React.ReactNode> = {
  "beauty-wellness": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.5 6.5l2 2M15.5 15.5l2 2M17.5 6.5l-2 2M8.5 15.5l-2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "home-services": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <path d="M4 11.5L12 4l8 7.5M6 10v9a1 1 0 001 1h3v-6h4v6h3a1 1 0 001-1v-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  automotive: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <path d="M4 16l1.5-5A2 2 0 017.4 9.5h9.2a2 2 0 011.9 1.5L20 16M4 16v3a1 1 0 001 1h1a1 1 0 001-1v-1h10v1a1 1 0 001 1h1a1 1 0 001-1v-3M4 16h16M7 13h.01M17 13h.01" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "professional-services": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
      <rect x="4" y="8" width="16" height="11" rx="1.5" />
      <path d="M9 8V6a2 2 0 012-2h2a2 2 0 012 2v2M4 13h16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function buildDestination(pathname: string, category?: string) {
  const params = new URLSearchParams();

  if (category) {
    params.set("category", category);
  }

  return params.size ? `${pathname}?${params.toString()}` : pathname;
}

export default function Home() {
  const { user } = useAuth();
  const [workers, setWorkers] = useState<MarketplaceProvider[]>([]);
  const [categories, setCategories] = useState<Awaited<ReturnType<typeof getCategories>>>([]);
  const nearbyRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    setFavoriteIds(getFavoriteProviderIds());
  }, []);

  useEffect(() => {
    let cancelled = false;
    getDemoWorkers().then((result) => {
      if (!cancelled) setWorkers(result);
    });
    getCategories().then((result) => {
      if (!cancelled) setCategories(result.slice(0, 6));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const getServiceHref = user
    ? buildDestination("/search")
    : buildDestination("/signup", undefined);
  const offerServiceHref = user
    ? "/onboarding/worker"
    : "/signup?role=worker&next=%2Fonboarding%2Fworker";

  const nearbyWorkers = [...workers]
    .sort((left, right) => left.distanceKm - right.distanceKm)
    .slice(0, 5);
  const featuredWorkers = [...workers]
    .filter((worker) => worker.featured || worker.verified)
    .slice(0, 5);

  const scrollRow = (ref: { current: HTMLDivElement | null }, direction: "left" | "right") => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: direction === "left" ? -320 : 320, behavior: "smooth" });
  };

  const toggleFavorite = (id: string) => {
    const next = toggleFavoriteProvider(id);
    setFavoriteIds(next);
  };

  const renderProfileCard = (worker: MarketplaceProvider, isFeatured: boolean) => {
    const isFavorite = favoriteIds.includes(worker.id);

    return (
      <article
        key={worker.id}
        className="min-w-[240px] flex-[0_0_240px] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)] sm:min-w-[260px] sm:flex-[0_0_260px] lg:min-w-[220px] lg:flex-[0_0_calc(25%-0.75rem)] xl:min-w-[220px] xl:flex-[0_0_calc(20%-0.8rem)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden p-3">
          <img src={worker.coverImage ?? worker.avatarUrl} alt={worker.name} className="h-full w-full rounded-[1.1rem] object-cover" />
          <div className="absolute left-5 top-5 rounded-full border border-white/70 bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-slate-700 backdrop-blur">
            {isFeatured ? (worker.featured ? "Top pro" : "Featured") : `${worker.distanceKm.toFixed(1)} km away`}
          </div>
          <button
            type="button"
            onClick={() => toggleFavorite(worker.id)}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/85 text-slate-700 shadow-sm transition hover:scale-105"
            aria-label={`Favorite ${worker.name}`}
          >
            <span className={`text-lg transition ${isFavorite ? "text-rose-500" : "text-slate-600"}`}>♥</span>
          </button>
          <div className="absolute bottom-5 left-5 rounded-full bg-slate-900/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
            {worker.verified ? "Verified" : "Trusted"}
          </div>
        </div>
        <div className="space-y-3 px-4 pb-4 pt-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-slate-900">{worker.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{worker.category}</p>
            </div>
            {isFeatured ? <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">Top rated</span> : null}
          </div>
          <p className="text-sm leading-6 text-slate-600">{worker.about}</p>
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span className="font-semibold text-slate-900">GH₵{worker.startingPrice}/hr</span>
            <span>{worker.serviceMode === "on-demand" ? "On demand" : "By appointment"}</span>
          </div>
          <div className="flex items-center gap-1 text-sm font-medium text-slate-700">
            <span className="text-amber-500">★</span>
            <span>{worker.ratingAverage.toFixed(worker.ratingAverage % 1 === 0 ? 0 : 2)} ({worker.ratingCount}+)</span>
          </div>
          <Link to={`/worker/${worker.id}`} className="inline-flex w-full items-center justify-center rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#11584f]">
            View profile
          </Link>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-8">
      <Welcome />

      <section className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="space-y-5">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge tone="muted">Nearby professionals</Badge>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900">Based on your location</h2>
              <p className="mt-1 text-sm text-slate-600">Quick picks from trusted local experts nearby.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => scrollRow(nearbyRef, "left")} className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" onClick={() => scrollRow(nearbyRef, "right")} className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </div>
          <div ref={nearbyRef} className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {nearbyWorkers.map((worker) => renderProfileCard(worker, false))}
          </div>
        </div>

        <div className="space-y-5 border-t border-slate-200 pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge tone="muted">Featured professionals</Badge>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900">Top-rated service providers with verified reviews</h2>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => scrollRow(featuredRef, "left")} className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" onClick={() => scrollRow(featuredRef, "right")} className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </div>
          <div ref={featuredRef} className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {featuredWorkers.map((worker) => renderProfileCard(worker, true))}
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <Badge tone="muted">Categories</Badge>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">What do you need help with?</h2>
            <p className="mt-1 text-sm text-slate-600">Pick a category and jump into a shortlist of nearby professionals.</p>
          </div>
          <Link to={buildDestination("/search")} className="text-sm font-semibold text-[var(--color-primary)]">
            View all
          </Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category, index) => {
            const professionals = category.providerCount;
            const rating = (4.5 + (index % 4) * 0.1).toFixed(1);

            return (
              <Link
                key={category.id}
                to={user ? buildDestination("/search", category.id) : `/signup?next=${encodeURIComponent(buildDestination("/search", category.id))}`}
                className="block"
              >
                <Card className="transition duration-200 hover:-translate-y-1 hover:border-[var(--color-primary)]/30">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-surface-muted)] text-[var(--color-primary)]">
                        {categoryIcons[category.id] ?? <span className="text-lg font-semibold">{category.icon}</span>}
                      </div>
                      <p className="mt-4 text-lg font-semibold text-slate-900">{category.title}</p>
                      <p className="mt-1 text-sm text-slate-500">{category.description}</p>
                    </div>
                    <Badge tone="muted">{rating}★</Badge>
                  </div>
                  <p className="mt-4 text-sm text-slate-600">{professionals} professionals nearby</p>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="about" className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <Badge tone="muted">How it works</Badge>
          <div className="mt-4 space-y-4">
            <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-slate-900">1. Tell us what you need</p>
              <p className="mt-1 text-sm text-slate-600">Search by service, location, or the kind of help you need right now.</p>
            </div>
            <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-slate-900">2. Find someone you trust</p>
              <p className="mt-1 text-sm text-slate-600">Compare profiles, reviews, availability, and real work before you book.</p>
            </div>
            <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-slate-900">3. Book and get it done</p>
              <p className="mt-1 text-sm text-slate-600">Confirm the job, chat with the pro, and keep everything in one place.</p>
            </div>
          </div>
        </Card>

        <Card>
          <Badge tone="success">Why people use LocalFix</Badge>
          <h2 className="mt-4 text-2xl font-semibold text-slate-900">Good work starts with people you can actually trust</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Bookings completed", value: "12.4k" },
              { label: "Verified pros", value: "3.2k" },
              { label: "Average response", value: "11 min" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">{stat.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-[1.25rem] border border-slate-200 bg-white p-4">
            <p className="text-sm leading-6 text-slate-700">
              "I found a plumber within minutes, checked their posts, and booked without calling three different numbers."
            </p>
            <p className="mt-3 text-sm font-semibold text-slate-900">Ama, Accra</p>
          </div>
        </Card>
      </section>

      <section id="support" className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,0.04)] sm:p-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Badge tone="muted">Ready to book?</Badge>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">Jump into a shortlist of professionals</h2>
          </div>
          <Link to={buildDestination("/search")} className="text-sm font-semibold text-[var(--color-primary)]">
            Browse professionals
          </Link>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to={getServiceHref} className="rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#11584f]">
            Find a pro
          </Link>
          <Link to={offerServiceHref} className="rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
            Offer your services
          </Link>
        </div>
      </section>

      <footer className="rounded-[2rem] bg-[var(--color-dark)] px-6 py-8 text-white shadow-soft">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark size="sm" className="ring-1 ring-white/15" />
              <p className="font-display text-2xl font-semibold">LocalFix</p>
            </div>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">Finding a trusted artisan should feel simple, warm, and immediate.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-200">
            <Link to="/search" className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/10">Search</Link>
            <Link to="/signup" className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/10">Sign up</Link>
            <Link to="/login" className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/10">Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}