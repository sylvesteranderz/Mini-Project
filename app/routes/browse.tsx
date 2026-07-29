import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";

import { getCategories, getDemoWorkers } from "~/api/catalog";
import { Card } from "~/components/common/Card";
import { Input } from "~/components/common/Input";
import { WorkerCard } from "~/components/worker/WorkerCard";

export default function Browse() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") ?? "all");

  const workers = useMemo(() => {
    return getDemoWorkers().filter((worker) => {
      const matchesQuery = `${worker.name} ${worker.bio} ${worker.town}`.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "all" || worker.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  return (
    <section className="space-y-6">
      <Card>
        <h1 className="text-3xl font-semibold text-white">Search local workers</h1>
        <p className="mt-2 text-sm text-slate-300">Phase 2 starts here, but the initial browse experience is already live.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Input label="Search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Plumber in East Legon" />
          <label className="flex flex-col gap-2 text-sm text-slate-200">
            <span className="font-medium text-slate-100">Category</span>
            <select
              className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-50 focus:border-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-300/30"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="all">All categories</option>
              {getCategories().map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {workers.map((worker) => (
          <WorkerCard key={worker.id} worker={worker} />
        ))}
      </div>
    </section>
  );
}