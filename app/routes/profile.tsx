import { Link } from "react-router";

import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { Input } from "~/components/common/Input";
import { ProtectedRoute } from "~/components/ProtectedRoute";
import { useAuth } from "~/hooks/useAuth";

export default function ProfileRoute() {
  return (
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  );
}

function ProfilePage() {
  const { user, workerProfile, updateAccount, enableRole } = useAuth();

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <Badge tone="muted">Your profile</Badge>
        <h1 className="mt-4 text-3xl font-semibold text-white">Edit your account</h1>
        <div className="mt-6 grid gap-4">
          <Input label="Name" name="profile-name" defaultValue={user?.name ?? ""} />
          <Input label="Phone" name="profile-phone" defaultValue={user?.phone ?? ""} />
          <Button
            onClick={async () => {
              const name = (document.querySelector('[name="profile-name"]') as HTMLInputElement)?.value ?? user?.name ?? "";
              const phone = (document.querySelector('[name="profile-phone"]') as HTMLInputElement)?.value ?? user?.phone ?? "";
              await updateAccount({ name, phone });
            }}
          >
            Save changes
          </Button>
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <Badge tone={workerProfile ? "success" : "warning"}>
            {workerProfile ? "Worker mode available" : "Customer only"}
          </Badge>
          <h2 className="mt-4 text-xl font-semibold text-white">Account status</h2>
        </div>
        <p className="text-sm leading-6 text-slate-300">
          {workerProfile
            ? `You have an active worker profile in ${workerProfile.serviceArea.town}.`
            : "Add a worker role later if you start offering services."}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/bookings" className="rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950">
            My bookings
          </Link>
          {!workerProfile && (
            <Button variant="secondary" onClick={() => enableRole("worker")}>
              Add worker role
            </Button>
          )}
        </div>
      </Card>
    </section>
  );
}