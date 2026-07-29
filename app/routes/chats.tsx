import { useParams } from "react-router";

import { Card } from "~/components/common/Card";

export default function Chat() {
  const { bookingId } = useParams();
  return (
    <Card>
      <h1 className="text-3xl font-semibold text-white">Chat</h1>
      <p className="mt-2 text-sm text-slate-300">Booking chat for {bookingId} is scaffolded for the contact phase.</p>
    </Card>
  );
}