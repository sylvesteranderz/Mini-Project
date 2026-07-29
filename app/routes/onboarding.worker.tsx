import { Form, redirect, useNavigate } from "react-router";

import { ProtectedRoute } from "~/components/ProtectedRoute";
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

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <Badge tone="muted">Phase 1</Badge>
        <h1 className="mt-4 text-3xl font-semibold text-white">Set up your worker profile</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
          This is the first pass of the LocalFix worker setup. It stores everything locally so
          you can test the flow before a real backend exists.
        </p>

        <div className="mt-6 grid gap-4">
          <Input label="Display name" defaultValue={user?.name ?? ""} name="name" />
          <Input label="Town / service area" defaultValue={workerProfile?.serviceArea.town ?? "Accra"} name="town" />
          <Input label="Service radius in km" type="number" defaultValue={workerProfile?.serviceArea.radiusKm ?? 10} name="radiusKm" />
          <Input label="Main category" defaultValue={workerProfile?.category ?? "plumbing"} name="category" />
          <TextArea
            label="Bio"
            defaultValue={workerProfile?.bio ?? ""}
            name="bio"
            hint="Short, trust-building summary that appears on your public profile."
          />
          <Button
            onClick={async () => {
              await updateAccount({ name: (document.querySelector('[name="name"]') as HTMLInputElement)?.value ?? user?.name ?? "" });
              await updateProfile({
                category: (document.querySelector('[name="category"]') as HTMLInputElement)?.value ?? "plumbing",
                bio: (document.querySelector('[name="bio"]') as HTMLTextAreaElement)?.value ?? "",
                serviceArea: {
                  town: (document.querySelector('[name="town"]') as HTMLInputElement)?.value ?? "Accra",
                  radiusKm: Number((document.querySelector('[name="radiusKm"]') as HTMLInputElement)?.value ?? 10),
                },
              });
              navigate("/profile");
            }}
          >
            Save profile
          </Button>
        </div>
      </Card>

      <Card className="space-y-4">
        <Badge tone="warning">Mocked workflow</Badge>
        <h2 className="text-xl font-semibold text-white">What happens next</h2>
        <div className="space-y-3 text-sm text-slate-300">
          <p>1. Profile edits persist in local storage.</p>
          <p>2. Worker mode becomes visible in the profile shell immediately.</p>
          <p>3. Later phases can read the same mock data without changing the UI contract.</p>
        </div>
      </Card>
    </section>
  );
}