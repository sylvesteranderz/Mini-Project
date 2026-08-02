import { Link } from "react-router";

import { getFavoriteProviders } from "~/api/favorites";
import { getBookingsForCurrentUser } from "~/api/mockStore";
import { Badge } from "~/components/common/Badge";
import { Button } from "~/components/common/Button";
import { Card } from "~/components/common/Card";
import { Input } from "~/components/common/Input";
import { ProtectedRoute } from "~/components/ProtectedRoute";
import { useAuth } from "~/hooks/useAuth";
import { formatDateTime } from "~/utils/format";

export default function ProfileRoute() {
  return (
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  );
}

function ProfilePage() {
  const { user, workerProfile, updateAccount, enableRole } = useAuth();
  const bookings = getBookingsForCurrentUser("customer");
  const favorites = getFavoriteProviders();

  const upcoming = bookings.slice(0, 3);

  return (
    <section className="space-y-6">
      <Card className="space-y-4">
        <Badge tone="muted">Customer dashboard</Badge>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Welcome back, {user?.name ?? "there"}</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">Manage your profile, check upcoming bookings, and keep favorite providers one tap away.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/search" className="inline-flex rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white">
              Find services
            </Link>
            <Link to="/bookings" className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
              My bookings
            </Link>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Upcoming bookings", value: String(upcoming.length) },
          { label: "Favorites", value: String(favorites.length) },
          { label: "Roles", value: user?.roles.join(" / ") ?? "-" },
          { label: "Worker mode", value: workerProfile ? "Enabled" : "Off" },
        ].map((stat) => (
          <Card key={stat.label} className="space-y-2">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{stat.label}</p>
            <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <Badge tone="muted">Account settings</Badge>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">Edit your account</h2>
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
          <Badge tone={workerProfile ? "success" : "warning"}>{workerProfile ? "Worker mode available" : "Customer only"}</Badge>
          <h2 className="text-xl font-semibold text-slate-900">Account status</h2>
          <p className="text-sm leading-6 text-slate-600">
            {workerProfile
              ? `You already have a worker profile in ${workerProfile.serviceArea.town}.`
              : "If you start offering services, you can enable worker mode later and complete your provider setup."}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/bookings" className="rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white">
              View bookings
            </Link>
            {!workerProfile && (
              <Button variant="secondary" onClick={() => enableRole("worker")}>
                Add worker role
              </Button>
            )}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <Badge tone="muted">Upcoming bookings</Badge>
          {upcoming.length > 0 ? (
            <div className="space-y-3">
              {upcoming.map((booking) => (
                <div key={booking.id} className="rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                  <p className="text-sm font-semibold text-slate-900">{booking.serviceName ?? booking.category}</p>
                  <p className="mt-1 text-sm text-slate-600">{booking.requestedTime}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">Created {formatDateTime(booking.createdAt)}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-600">You have no upcoming bookings yet.</p>
          )}
        </Card>

        <Card className="space-y-4">
          <Badge tone="muted">Saved providers</Badge>
          {favorites.length > 0 ? (
            <div className="space-y-3">
              {favorites.map((provider) => (
                <div key={provider.id} className="flex items-center justify-between gap-3 rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4">
                  <div>
                    <p className="font-semibold text-slate-900">{provider.businessName}</p>
                    <p className="text-sm text-slate-600">{provider.category} · {provider.location}</p>
                  </div>
                  <Link to={`/worker/${provider.id}`} className="text-sm font-semibold text-[var(--color-primary)]">
                    Open
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-600">Use the heart icon on provider cards to save people here.</p>
          )}
        </Card>
      </div>
    </section>
  );
}
