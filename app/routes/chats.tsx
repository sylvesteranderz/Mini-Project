import { useParams } from "react-router";

export default function Chat() {
  const { bookingId } = useParams();
  return <div><h1>Chat — Booking {bookingId}</h1></div>;
}