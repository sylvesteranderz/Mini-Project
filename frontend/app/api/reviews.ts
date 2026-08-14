import { supabase } from "./supabase";

export type Review = {
  id: string;
  workerId: string;
  customerId: string | null;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

type ReviewRow = {
  id: string;
  worker_id: string;
  customer_id: string | null;
  author_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

function mapReview(row: ReviewRow): Review {
  return {
    id: row.id,
    workerId: row.worker_id,
    customerId: row.customer_id,
    authorName: row.author_name,
    rating: row.rating,
    comment: row.comment,
    createdAt: row.created_at,
  };
}

export async function fetchReviewFor(workerId: string, customerId: string): Promise<Review | null> {
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("worker_id", workerId)
    .eq("customer_id", customerId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return mapReview(data as ReviewRow);
}

export async function submitReview(input: {
  workerId: string;
  rating: number;
  comment: string;
}): Promise<Review> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("You must be signed in to leave a review.");
  }

  const authorName =
    (user.user_metadata?.name as string | undefined) ||
    (user.user_metadata?.full_name as string | undefined) ||
    user.email?.split("@")[0] ||
    "Customer";

  const { data, error } = await supabase
    .from("reviews")
    .insert({
      worker_id: input.workerId,
      customer_id: user.id,
      author_name: authorName,
      rating: input.rating,
      comment: input.comment,
    })
    .select()
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Could not submit your review. Please try again.");
  }

  return mapReview(data as ReviewRow);
}
