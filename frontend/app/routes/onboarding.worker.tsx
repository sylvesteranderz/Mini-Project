import { useEffect, useState } from "react";
import { ProtectedRoute } from "~/components/ProtectedRoute";
import { useNavigate } from "react-router";

import { getCategories } from "~/api/catalog";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { Input } from "~/components/common/Input";
import { TextArea } from "~/components/common/TextArea";
import { useAuth } from "~/hooks/useAuth";

export default function WorkerOnboardingRoute() {
  return (
    <ProtectedRoute roles={["worker"]}>
      <WorkerOnboardingPage />
    </ProtectedRoute>
  );
}

function WorkerOnboardingPage() {
  const { user, workerProfile, updateProfile, updateAccount } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Awaited<ReturnType<typeof getCategories>>>([]);

  const [displayName, setDisplayName] = useState(user?.name ?? "");
  const [town, setTown] = useState(workerProfile?.serviceArea.town ?? "Accra");
  const [radiusKm, setRadiusKm] = useState(String(workerProfile?.serviceArea.radiusKm ?? 10));
  const [category, setCategory] = useState(workerProfile?.category ?? "plumbing");
  const [bio, setBio] = useState(workerProfile?.bio ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <Badge tone="muted">Provider setup</Badge>
        <h1 className="mt-4 text-3xl font-semibold text-slate-900">Set up your provider profile</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Complete the basics now so your listing can be refined later with media, verification documents, and pricing updates.
        </p>

        <div className="mt-6 grid gap-4">
          <Input
            label="Display name"
            value={displayName}
            onChange={(event) => {
              setDisplayName(event.target.value);
              setError(null);
            }}
          />
          <Input
            label="Town / service area"
            value={town}
            onChange={(event) => {
              setTown(event.target.value);
              setError(null);
            }}
          />
          <Input
            label="Service radius in km"
            type="number"
            value={radiusKm}
            onChange={(event) => {
              setRadiusKm(event.target.value);
              setError(null);
            }}
          />

          <label className="flex flex-col gap-2 text-sm text-slate-700">
            <span className="font-medium text-slate-700">Main category</span>
            <select
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-[var(--color-primary)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setError(null);
              }}
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.title}
                </option>
              ))}
            </select>
          </label>

          <TextArea
            label="Bio"
            value={bio}
            onChange={(event) => {
              setBio(event.target.value);
              setError(null);
            }}
            hint="Short, trust-building summary that appears on your public profile."
          />

          {error && (
            <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </p>
          )}

          <Button
            disabled={isSaving}
            onClick={async () => {
              if (!displayName.trim()) {
                setError("Please enter your display name.");
                return;
              }
              if (!town.trim()) {
                setError("Please enter your town or service area.");
                return;
              }
              const radius = Number(radiusKm);
              if (!radiusKm || isNaN(radius) || radius <= 0) {
                setError("Please enter a valid service radius in kilometres.");
                return;
              }
              setIsSaving(true);
              setError(null);
              try {
                await updateAccount({ name: displayName.trim() });
                await updateProfile({
                  category,
                  bio: bio.trim(),
                  serviceArea: {
                    town: town.trim(),
                    radiusKm: radius,
                  },
                });
                navigate("/dashboard");
              } catch (err) {
                setError(err instanceof Error ? err.message : "Could not save your profile. Please try again.");
              } finally {
                setIsSaving(false);
              }
            }}
          >
            {isSaving ? "Saving…" : "Save profile"}
          </Button>
        </div>
      </Card>

      <Card className="space-y-4">
        <Badge tone="warning">Verified later</Badge>
        <h2 className="text-xl font-semibold text-slate-900">What happens next</h2>
        <div className="space-y-3 text-sm text-slate-600">
          <p>1. Your profile is saved and can be updated any time.</p>
          <p>2. You'll start appearing to customers browsing your category right away.</p>
          <p>3. ID and document verification can be completed later from your dashboard — no need to finish everything now.</p>
        </div>
      </Card>
    </section>
  );
}
