import { Badge } from "~/components/common/Badge";
import type { BookingStatus } from "~/api/mockStore";

type BookingStatusGateProps = {
  status: BookingStatus;
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

export function BookingStatusGate({ status, children, fallback }: BookingStatusGateProps) {
  if (status === "requested") {
    return (
      fallback ?? (
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <Badge tone="warning">Locked</Badge>
          <p className="mt-3">Contact actions unlock once the provider confirms the booking.</p>
        </div>
      )
    );
  }

  if (status === "cancelled") {
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
        <Badge tone="warning">Cancelled</Badge>
        <p className="mt-3">This booking was cancelled. Contact actions are disabled.</p>
      </div>
    );
  }

  return <>{children}</>;
}