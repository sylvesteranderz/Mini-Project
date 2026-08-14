import { supabase } from "../supabase";
import {
  createBooking as createMockBooking,
  getBookingsForCurrentUser as getMockBookings,
  getBookingById as getMockBookingById,
  type Booking,
  type BookingStatus,
} from "../mockStore";

export async function fetchUserBookings(role: "customer" | "worker" | "all" = "all"): Promise<Booking[]> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return getMockBookings(role);
  }

  try {
    let query = supabase.from("bookings").select("*").order("created_at", { ascending: false });

    if (role === "customer") {
      query = query.eq("customer_id", user.id);
    } else if (role === "worker") {
      query = query.eq("worker_id", user.id);
    } else {
      query = query.or(`customer_id.eq.${user.id},worker_id.eq.${user.id}`);
    }

    const { data, error } = await query;
    if (error || !data) {
      return getMockBookings(role);
    }

    return data.map((b) => ({
      id: b.id,
      customerId: b.customer_id,
      workerId: b.worker_id,
      category: b.category,
      serviceName: b.service_name,
      serviceMode: b.service_mode,
      description: b.description,
      location: b.location,
      attachmentUrls: b.attachment_urls || [],
      requestedTime: b.requested_time,
      status: b.status as BookingStatus,
      createdAt: b.created_at,
      updatedAt: b.updated_at,
    }));
  } catch {
    return getMockBookings(role);
  }
}

export async function fetchBookingById(id: string): Promise<Booking | null> {
  try {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return getMockBookingById(id);
    }

    return {
      id: data.id,
      customerId: data.customer_id,
      workerId: data.worker_id,
      category: data.category,
      serviceName: data.service_name,
      serviceMode: data.service_mode,
      description: data.description,
      location: data.location,
      attachmentUrls: data.attachment_urls || [],
      requestedTime: data.requested_time,
      status: data.status as BookingStatus,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  } catch {
    return getMockBookingById(id);
  }
}

export async function insertBooking(input: {
  workerId: string;
  category: string;
  serviceName?: string;
  serviceMode?: "appointment" | "on-demand";
  description: string;
  location?: string;
  requestedTime: string;
  attachmentUrls: string[];
}): Promise<Booking> {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return createMockBooking(input);
  }

  try {
    const { data, error } = await supabase
      .from("bookings")
      .insert({
        customer_id: user.id,
        worker_id: input.workerId,
        category: input.category,
        service_name: input.serviceName,
        service_mode: input.serviceMode || "appointment",
        description: input.description,
        location: input.location,
        attachment_urls: input.attachmentUrls,
        requested_time: input.requestedTime,
        status: "requested",
      })
      .select()
      .single();

    if (error || !data) {
      return createMockBooking(input);
    }

    // Auto create notification
    await supabase.from("notifications").insert({
      user_id: user.id,
      title: "Booking request sent",
      body: `Your ${input.category.toLowerCase()} request is waiting for provider review.`,
      href: `/bookings/${data.id}`,
      read: false,
    });

    return {
      id: data.id,
      customerId: data.customer_id,
      workerId: data.worker_id,
      category: data.category,
      serviceName: data.service_name,
      serviceMode: data.service_mode,
      description: data.description,
      location: data.location,
      attachmentUrls: data.attachment_urls || [],
      requestedTime: data.requested_time,
      status: data.status as BookingStatus,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  } catch {
    return createMockBooking(input);
  }
}

export async function updateBookingStatus(
  bookingId: string,
  status: BookingStatus,
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from("bookings")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", bookingId);

    return !error;
  } catch {
    return false;
  }
}
