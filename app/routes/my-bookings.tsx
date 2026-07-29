import { Card } from "~/components/common/Card";

export default function MyBookings() {
  return (
    <Card>
      <h1 className="text-3xl font-semibold text-white">My bookings</h1>
      <p className="mt-2 text-sm text-slate-300">
        Booking lifecycle, filtering, and chat status gates will be expanded in the next phase.
      </p>
    </Card>
  );
}