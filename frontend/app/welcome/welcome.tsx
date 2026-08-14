import { useEffect, useState } from "react";
import { Link } from "react-router";

const heroImages = [
  "/cleaner.jpg",
  "/cleaner-2.jpg",
  "/cleaner-3.jpg",
  "/plumber.jpg",
  "/landing-constriction.jpg",
];

export function Welcome() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="min-h-[calc(100vh-8rem)] py-4 sm:py-8">
      <section className="grid gap-8 overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/80 p-6 shadow-soft backdrop-blur sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
        <div className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/10 px-3 py-1 text-sm font-semibold text-[var(--color-primary)]">
            Trusted local help, booked in minutes
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Find the right pro for the job, without the hassle.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
            Browse verified cleaners, plumbers, and handymen, compare availability,
            and book from your phone in a few taps.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/signup"
              className="rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-primary)]/90"
            >
              Get started
            </Link>
            <Link
              to="/search"
              className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              Browse services
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-2">Same-day booking</span>
            <span className="rounded-full bg-slate-100 px-3 py-2">Verified professionals</span>
            <span className="rounded-full bg-slate-100 px-3 py-2">Secure payments</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="hero-float relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 p-2 shadow-soft">
            <div className="relative h-[320px] overflow-hidden rounded-[1.25rem] sm:h-[400px]">
              {heroImages.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`Featured service ${index + 1}`}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out ${
                    index === activeImage
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-3 scale-[1.03] opacity-0"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5">
                <div className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-primary)]">
                  Live availability
                </div>
                <div className="rounded-full border border-white/50 bg-slate-950/25 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                  {activeImage + 1}/{heroImages.length} featured
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {heroImages.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={`Show service ${index + 1}`}
                onClick={() => setActiveImage(index)}
                className={`overflow-hidden rounded-xl border transition ${
                  index === activeImage
                    ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20"
                    : "border-slate-200"
                }`}
              >
                <img src={image} alt="" className="h-16 w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
