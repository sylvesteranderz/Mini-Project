import { Link } from "react-router";

import { getCategories, getDemoWorkers } from "~/api/catalog";
import { BrandMark } from "~/components/common/BrandMark";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { WorkerCard } from "~/components/worker/WorkerCard";
import { useAuth } from "~/hooks/useAuth";

function buildDestination(pathname: string, category?: string) {
  const params = new URLSearchParams();

  if (category) {
    params.set("category", category);
  }

  return params.size ? `${pathname}?${params.toString()}` : pathname;
}

export default function Home() {
  const { user } = useAuth();
  const workers = getDemoWorkers().slice(0, 3);
  const categories = getCategories().slice(0, 6);
  const popularSearches = ["Plumber", "Electrician", "Barber", "Cleaner", "Mechanic", "Tutor", "Carpenter", "Painter"];

  const getServiceHref = user
    ? buildDestination("/search")
    : buildDestination("/signup", undefined);
  const offerServiceHref = user
    ? "/onboarding/worker"
    : "/signup?role=worker&next=%2Fonboarding%2Fworker";

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="space-y-6">
          <Badge tone="muted">ServLink · local services, instantly</Badge>
          <h1 className="max-w-2xl font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            What service do you need?
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Find a trusted electrician, plumber, barber, carpenter, cleaner, or mechanic without scrolling through a long pitch.
          </p>

          <Card className="space-y-4 rounded-[2rem] border-slate-200">
            <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto]">
              <label className="flex flex-col gap-2 text-sm text-slate-700">
                <span>Service</span>
                <input
                  type="text"
                  placeholder="Electrician, barber, plumber..."
                  className="rounded-full border border-slate-200 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]/50"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm text-slate-700">
                <span>Location</span>
                <input
                  type="text"
                  placeholder="Accra, Tema, Kumasi"
                  className="rounded-full border border-slate-200 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]/50"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm text-slate-700">
                <span>Date</span>
                <input
                  type="date"
                  className="rounded-full border border-slate-200 bg-white px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]/50"
                />
              </label>
              <Link to={getServiceHref} className="self-end">
                <Button fullWidth>Search</Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {popularSearches.map((item) => (
                <Link
                  key={item}
                  to={user ? buildDestination("/search", item.toLowerCase()) : `/signup?next=${encodeURIComponent(buildDestination("/search", item.toLowerCase()))}`}
                  className="rounded-full border border-slate-200 bg-[var(--color-surface-muted)] px-4 py-2 text-sm text-slate-700 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                >
                  {item}
                </Link>
              ))}
            </div>
          </Card>

          <div className="flex flex-wrap gap-3">
            <Link to={getServiceHref}>
              <Button>Get a Service</Button>
            </Link>
            <Link to={offerServiceHref}>
              <Button variant="secondary">Offer a Service</Button>
            </Link>
          </div>
        </div>

        <Card className="overflow-hidden rounded-[2rem] border-slate-200 bg-white p-0">
          <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
            <div className="flex min-h-[360px] items-center justify-center bg-[var(--color-surface-muted)] p-8">
              <div className="relative h-72 w-full max-w-sm rounded-[2rem] bg-[#fef7ef] p-6 shadow-soft">
                <div className="absolute left-6 top-6 h-20 w-20 rounded-full bg-[#FFB703]/20"></div>
                <div className="absolute right-8 top-16 h-24 w-24 rounded-full bg-[#2A9D8F]/15"></div>
                <div className="absolute left-10 bottom-10 h-28 w-28 rounded-[2rem] bg-white shadow-soft"></div>
                <div className="absolute right-10 bottom-12 h-24 w-24 rounded-[1.75rem] bg-[#136F63]/15"></div>
                <div className="absolute inset-x-10 bottom-8 h-3 rounded-full bg-slate-200"></div>
                <div className="absolute inset-x-14 top-24 h-24 rounded-[1.5rem] bg-white shadow-soft"></div>
                <p className="absolute bottom-6 left-6 text-sm font-semibold text-slate-700">Local pros at a glance</p>
              </div>
            </div>
            <div className="space-y-4 p-6">
              <Badge tone="success">Trusted nearby</Badge>
              <h2 className="text-2xl font-semibold text-slate-900">Premium social discovery, built for urgent local needs</h2>
              <p className="text-sm leading-6 text-slate-600">
                Browse profiles like a social feed, then book in seconds. The app keeps discovery, trust, and communication in one place.
              </p>
              <div className="grid gap-3 text-sm">
                <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                  <p className="text-slate-500">Available today</p>
                  <p className="mt-1 font-semibold text-slate-900">Nearby professionals with live status</p>
                </div>
                <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                  <p className="text-slate-500">Verified work</p>
                  <p className="mt-1 font-semibold text-slate-900">Photos, reviews, and trust signals</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <Badge tone="muted">Categories</Badge>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">Popular categories</h2>
            <p className="mt-1 text-sm text-slate-600">Tap one to jump straight into filtered discovery.</p>
          </div>
          <Link to={buildDestination("/search")} className="text-sm font-semibold text-[var(--color-primary)]">
            View all
          </Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category, index) => {
            const professionals = 24 + index * 7;
            const rating = (4.5 + (index % 4) * 0.1).toFixed(1);

            return (
              <Link
                key={category}
                to={user ? buildDestination("/search", category) : `/signup?next=${encodeURIComponent(buildDestination("/search", category))}`}
                className="block"
              >
                <Card className="transition duration-200 hover:-translate-y-1 hover:border-[var(--color-primary)]/30">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-surface-muted)] text-lg font-semibold text-[var(--color-primary)]">
                        {category.slice(0, 1).toUpperCase()}
                      </div>
                      <p className="mt-4 text-lg font-semibold capitalize text-slate-900">{category}</p>
                    </div>
                    <Badge tone="muted">{rating}★</Badge>
                  </div>
                  <p className="mt-4 text-sm text-slate-600">{professionals} professionals</p>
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
              <p className="text-sm font-semibold text-slate-900">1. Choose a service</p>
              <p className="mt-1 text-sm text-slate-600">Start from a category, a search term, or a nearby professional card.</p>
            </div>
            <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-slate-900">2. Pick a trusted pro</p>
              <p className="mt-1 text-sm text-slate-600">Compare ratings, location, price, availability, and portfolio posts.</p>
            </div>
            <div className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
              <p className="text-sm font-semibold text-slate-900">3. Book and chat</p>
              <p className="mt-1 text-sm text-slate-600">Once confirmed, booking chat, WhatsApp, and call reveal unlock automatically.</p>
            </div>
          </div>
        </Card>

        <Card>
          <Badge tone="success">Social proof</Badge>
          <h2 className="mt-4 text-2xl font-semibold text-slate-900">People trust the platform because the work is visible</h2>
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

      <section id="support">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Badge tone="muted">Featured professionals</Badge>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">Instagram-like profiles</h2>
          </div>
          <Link to={buildDestination("/search")} className="text-sm font-semibold text-[var(--color-primary)]">
            Browse professionals
          </Link>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {workers.map((worker) => (
            <WorkerCard key={worker.id} worker={worker} />
          ))}
        </div>
      </section>

      <footer className="rounded-[2rem] bg-[var(--color-dark)] px-6 py-8 text-white shadow-soft">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark size="sm" className="ring-1 ring-white/15" />
              <p className="font-display text-2xl font-semibold">ServLink</p>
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