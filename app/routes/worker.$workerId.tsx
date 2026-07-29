import { Link, useParams } from "react-router";

import { getWorkerById } from "~/api/catalog";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { WorkerCard } from "~/components/worker/WorkerCard";

export default function WorkerProfileRoute() {
  const { workerId } = useParams();
  const worker = workerId ? getWorkerById(workerId) : null;

  if (!worker) {
    return (
      <Card>
        <h1 className="text-2xl font-semibold text-white">Worker not found</h1>
        <p className="mt-2 text-sm text-slate-300">The worker profile you requested does not exist yet.</p>
        <Link to="/search" className="mt-4 inline-flex rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950">
          Back to search
        </Link>
      </Card>
    );
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <WorkerCard worker={worker} />
        <Card>
          <Badge tone="muted">Portfolio</Badge>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {worker.portfolio.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/50">
                <img src={item.mediaUrl} alt={item.caption} className="h-44 w-full object-cover" />
                <div className="p-4">
                  <p className="text-sm text-white">{item.caption}</p>
                  {item.categoryTag && <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{item.categoryTag}</p>}
                </div>
              </article>
            ))}
          </div>
        </Card>
      </div>

      <Card className="space-y-4">
        <Badge tone={worker.availableToday ? "success" : "warning"}>
          {worker.availableToday ? "Available today" : "Not available today"}
        </Badge>
        <h2 className="text-xl font-semibold text-white">Book this worker</h2>
        <p className="text-sm leading-6 text-slate-300">
          The booking request flow is available in the next phase, but the route is already wired.
        </p>
        <Button fullWidth>
          <Link to={`/booking/new/${worker.id}`}>Continue to booking</Link>
        </Button>
      </Card>
    </section>
  );
}