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
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
          <Badge tone="warning">Locked</Badge>
          <p className="mt-3">Contact actions unlock once the worker confirms the booking.</p>
        </div>
      )
    );
  }

  return <>{children}</>;
}