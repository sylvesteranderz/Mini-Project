import { supabase } from "../supabase";
import {
  getMessagesForBooking as getMockMessages,
  sendMessage as sendMockMessage,
  type Message,
} from "../mockStore";

export async function fetchMessagesForBooking(bookingId: string): Promise<Message[]> {
  try {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("booking_id", bookingId)
      .order("sent_at", { ascending: true });

    if (error || !data || data.length === 0) {
      return getMockMessages(bookingId);
    }

    return data.map((m) => ({
      id: m.id,
      bookingId: m.booking_id,
      senderId: m.sender_id,
      text: m.text,
      attachmentUrl: m.attachment_url,
      sentAt: m.sent_at,
    }));
  } catch {
    return getMockMessages(bookingId);
  }
}

export async function insertMessage(input: {
  bookingId: string;
  text?: string;
  attachmentUrl?: string;
}): Promise<Message> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return sendMockMessage(input);
  }

  try {
    const { data, error } = await supabase
      .from("messages")
      .insert({
        booking_id: input.bookingId,
        sender_id: user.id,
        text: input.text,
        attachment_url: input.attachmentUrl,
      })
      .select()
      .single();

    if (error || !data) {
      return sendMockMessage(input);
    }

    return {
      id: data.id,
      bookingId: data.booking_id,
      senderId: data.sender_id,
      text: data.text,
      attachmentUrl: data.attachment_url,
      sentAt: data.sent_at,
    };
  } catch {
    return sendMockMessage(input);
  }
}

export function subscribeToBookingMessages(
  bookingId: string,
  onNewMessage: (msg: Message) => void,
) {
  const channel = supabase
    .channel(`booking-messages:${bookingId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: `booking_id=eq.${bookingId}`,
      },
      (payload) => {
        const m = payload.new as {
          id: string;
          booking_id: string;
          sender_id: string;
          text?: string;
          attachment_url?: string;
          sent_at: string;
        };
        onNewMessage({
          id: m.id,
          bookingId: m.booking_id,
          senderId: m.sender_id,
          text: m.text,
          attachmentUrl: m.attachment_url,
          sentAt: m.sent_at,
        });
      },
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
