import { supabase } from "./supabase";

export type ServiceMode = "appointment" | "on-demand" | "both";

export type BookingType = "Book" | "Request Service" | "Either";

export type ProviderCategoryGroup = {
  id: string;
  title: string;
  description: string;
  icon: string;
  searchHint: string;
  categories: string[];
};

export type ProviderService = {
  name: string;
  description: string;
  duration: string;
  priceFrom: number;
  bookingType: BookingType;
  locationType: "provider location" | "customer location" | "either";
};

export type ProviderReview = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

export type MarketplaceProvider = {
  id: string;
  name: string;
  businessName: string;
  categoryGroup: string;
  category: string;
  location: string;
  phone: string;
  distanceKm: number;
  ratingAverage: number;
  ratingCount: number;
  startingPrice: number;
  availableToday: boolean;
  verified: boolean;
  featured: boolean;
  favorite: boolean;
  serviceMode: ServiceMode;
  locationType: "provider location" | "customer location" | "either";
  responseTime: string;
  yearsExperience: number;
  coverImage: string;
  avatarUrl: string;
  about: string;
  serviceArea: string;
  tags: string[];
  services: ProviderService[];
  availability: { day: string; hours: string; status?: string }[];
  gallery: { id: string; url: string; caption: string }[];
  reviews: ProviderReview[];
};

export type MarketplaceSearchSort =
  | "recommended"
  | "highest-rated"
  | "most-reviewed"
  | "closest"
  | "lowest-price"
  | "highest-price";

// Static taxonomy used to organize categories in the UI. This is not provider
// data, so it stays hardcoded rather than coming from Supabase.
const categoryGroups: ProviderCategoryGroup[] = [
  {
    id: "beauty-wellness",
    title: "Beauty & Wellness",
    description: "Barbers, salons, nails, massage, and personal care.",
    icon: "✦",
    searchHint: "barber, salon, nails, massage",
    categories: ["barber", "hair salon", "nail technician", "makeup artist", "massage therapist"],
  },
  {
    id: "home-services",
    title: "Home Services",
    description: "Plumbers, electricians, cleaners, and repair experts.",
    icon: "⌂",
    searchHint: "plumber, electrician, cleaner, handyman",
    categories: ["plumber", "electrician", "cleaner", "handyman", "ac technician"],
  },
  {
    id: "automotive",
    title: "Automotive",
    description: "Mechanical, wash, tire, and auto electrical support.",
    icon: "◌",
    searchHint: "mechanic, car wash, tire, auto electrical",
    categories: ["mechanic", "car wash", "auto electrician", "tire service"],
  },
  {
    id: "professional-services",
    title: "Professional Services",
    description: "Photography, tutoring, design, and event support.",
    icon: "◎",
    searchHint: "photographer, tutor, designer, event services",
    categories: ["photographer", "tutor", "designer", "event service"],
  },
];

const FALLBACK_AVATAR =
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80";
const FALLBACK_COVER =
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80";

// One representative photo per specific trade, matched against worker_profiles.category
// by keyword (category is free text, not an enum, so this can't be an exact-match lookup).
const CATEGORY_COVER_THEMES: { keywords: string[]; url: string }[] = [
  {
    keywords: ["plumb"],
    url: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
  },
  {
    keywords: ["electric"],
    url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=80",
  },
  {
    keywords: ["barber", "hair", "salon", "nail", "makeup", "massage", "beauty"],
    url: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1400&q=80",
  },
  {
    keywords: ["clean"],
    url: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1400&q=80",
  },
  {
    keywords: ["mechanic", "auto", "car", "tire", "garage"],
    url: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1400&q=80",
  },
  {
    keywords: ["photo"],
    url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80",
  },
  {
    keywords: ["tutor", "teach", "lesson", "design", "event"],
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
  },
];

// Broader fallback for a category that doesn't match any specific theme above —
// keyed by the fixed 4-value category_group taxonomy instead of free-text category.
const CATEGORY_GROUP_COVER_IMAGES: Record<string, string> = {
  "home-services": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
  "beauty-wellness": "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1400&q=80",
  automotive: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1400&q=80",
  "professional-services": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80",
};

function resolveCoverImage(row: WorkerProfileRow): string {
  if (row.cover_image) {
    return row.cover_image;
  }

  const category = (row.category ?? "").toLowerCase().trim();
  const theme = CATEGORY_COVER_THEMES.find((entry) => entry.keywords.some((keyword) => category.includes(keyword)));
  if (theme) {
    return theme.url;
  }

  return CATEGORY_GROUP_COVER_IMAGES[row.category_group ?? ""] ?? FALLBACK_COVER;
}

const CACHE_TTL_MS = 15_000;

type WorkerProfileRow = {
  id: string;
  business_name: string | null;
  category_group: string | null;
  category: string | null;
  bio: string | null;
  years_experience: number | null;
  town: string | null;
  radius_km: number | null;
  starting_price: number | null;
  service_mode: string | null;
  location_type: string | null;
  response_time: string | null;
  available_today: boolean | null;
  verified: boolean | null;
  featured: boolean | null;
  cover_image: string | null;
  rating_average: number | null;
  rating_count: number | null;
  price_guide: unknown;
  working_hours: unknown;
  services: unknown;
  gallery: unknown;
};

type ProfileRow = {
  id: string;
  name: string | null;
  phone: string | null;
  avatar_url: string | null;
  roles: string[] | null;
};

type ReviewRow = {
  id: string;
  worker_id: string;
  author_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

function toServiceMode(value: unknown): ServiceMode {
  return value === "on-demand" || value === "appointment" || value === "both" ? value : "both";
}

function toLocationType(value: unknown): MarketplaceProvider["locationType"] {
  return value === "provider location" || value === "customer location" || value === "either"
    ? value
    : "either";
}

function toBookingType(value: unknown): BookingType {
  return value === "Book" || value === "Request Service" || value === "Either" ? value : "Request Service";
}

function asRecordArray(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? value.filter((item): item is Record<string, unknown> => !!item && typeof item === "object") : [];
}

function normalizeServices(row: WorkerProfileRow): ProviderService[] {
  const mapped = asRecordArray(row.services).map((item) => ({
    name: String(item.name ?? row.category ?? "General service"),
    description: String(item.description ?? ""),
    duration: String(item.duration ?? "By appointment"),
    priceFrom: Number(item.priceFrom ?? row.starting_price ?? 0),
    bookingType: toBookingType(item.bookingType),
    locationType: toLocationType(item.locationType ?? row.location_type),
  }));

  if (mapped.length > 0) {
    return mapped;
  }

  const priceGuide = asRecordArray(row.price_guide);
  if (priceGuide.length > 0) {
    return priceGuide.map((entry) => ({
      name: String(entry.label ?? row.category ?? "Service"),
      description: `${row.category ?? "Service"} with ${row.business_name ?? "this provider"}.`,
      duration: "By appointment",
      priceFrom: Number(entry.priceFrom ?? row.starting_price ?? 0),
      bookingType: "Request Service" as BookingType,
      locationType: toLocationType(row.location_type),
    }));
  }

  // No services configured yet (e.g. a worker who just signed up and hasn't
  // completed onboarding) — synthesize one so booking flows still have
  // something selectable instead of an empty list.
  return [
    {
      name: row.category ?? "General service",
      description: `Get in touch to discuss your ${row.category ?? "service"} needs.`,
      duration: "By appointment",
      priceFrom: Number(row.starting_price ?? 0),
      bookingType: "Request Service",
      locationType: toLocationType(row.location_type),
    },
  ];
}

function normalizeAvailability(row: WorkerProfileRow): MarketplaceProvider["availability"] {
  return asRecordArray(row.working_hours)
    .filter((item) => item.day)
    .map((item) => ({
      day: String(item.day),
      hours: item.hours
        ? String(item.hours)
        : item.start && item.end
          ? `${item.start} - ${item.end}`
          : "By appointment",
      status: item.status ? String(item.status) : undefined,
    }));
}

function normalizeGallery(row: WorkerProfileRow): MarketplaceProvider["gallery"] {
  const gallery = asRecordArray(row.gallery)
    .filter((item) => item.url)
    .map((item, index) => ({
      id: String(item.id ?? `${row.id}-gallery-${index}`),
      url: String(item.url),
      caption: String(item.caption ?? ""),
    }));

  if (gallery.length > 0) {
    return gallery;
  }

  // No portfolio photos uploaded yet — show the cover photo as a stand-in
  // instead of leaving the gallery section blank.
  return [
    {
      id: `${row.id}-gallery-cover`,
      url: resolveCoverImage(row),
      caption: row.business_name ? `${row.business_name}'s cover photo` : "Cover photo",
    },
  ];
}

function buildTags(row: WorkerProfileRow): string[] {
  const tags: string[] = [];
  if (row.verified) tags.push("Verified");
  if (row.featured) tags.push("Featured");
  if (row.available_today) tags.push("Available today");
  return tags;
}

function toProvider(row: WorkerProfileRow, profile: ProfileRow | undefined, reviews: ProviderReview[]): MarketplaceProvider {
  const name = profile?.name ?? "LocalFix professional";

  return {
    id: row.id,
    name,
    businessName: row.business_name ?? name,
    categoryGroup: row.category_group ?? "home-services",
    category: row.category ?? "General",
    location: row.town ?? "Accra",
    phone: profile?.phone ?? "",
    distanceKm: 0,
    ratingAverage: Number(row.rating_average ?? 0),
    ratingCount: Number(row.rating_count ?? reviews.length),
    startingPrice: Number(row.starting_price ?? 0),
    availableToday: Boolean(row.available_today),
    verified: Boolean(row.verified),
    featured: Boolean(row.featured),
    favorite: false,
    serviceMode: toServiceMode(row.service_mode),
    locationType: toLocationType(row.location_type),
    responseTime: row.response_time ?? "Usually responds within a day",
    yearsExperience: Number(row.years_experience ?? 0),
    coverImage: resolveCoverImage(row),
    avatarUrl: profile?.avatar_url ?? FALLBACK_AVATAR,
    about: row.bio ?? "",
    serviceArea: row.radius_km ? `${row.town ?? "Accra"} (within ${row.radius_km} km)` : row.town ?? "Accra",
    tags: buildTags(row),
    services: normalizeServices(row),
    availability: normalizeAvailability(row),
    gallery: normalizeGallery(row),
    reviews,
  };
}

let cachedProviders: MarketplaceProvider[] | null = null;
let cachedAt = 0;
let inFlight: Promise<MarketplaceProvider[]> | null = null;

async function loadProviders(): Promise<MarketplaceProvider[]> {
  const { data: workerRows, error: workerError } = await supabase.from("worker_profiles").select("*");

  if (workerError || !workerRows || workerRows.length === 0) {
    return [];
  }

  const ids = workerRows.map((row) => (row as WorkerProfileRow).id);

  const [{ data: profileRows }, { data: reviewRows }] = await Promise.all([
    supabase.from("profiles").select("id, name, phone, avatar_url, roles").in("id", ids),
    supabase.from("reviews").select("id, worker_id, author_name, rating, comment, created_at").in("worker_id", ids),
  ]);

  const profileById = new Map((profileRows ?? []).map((row) => [row.id, row as ProfileRow]));

  const reviewsByWorkerId = new Map<string, ProviderReview[]>();
  for (const review of (reviewRows ?? []) as ReviewRow[]) {
    const list = reviewsByWorkerId.get(review.worker_id) ?? [];
    list.push({
      id: review.id,
      author: review.author_name,
      rating: review.rating,
      comment: review.comment,
      date: review.created_at,
    });
    reviewsByWorkerId.set(review.worker_id, list);
  }

  return (workerRows as WorkerProfileRow[])
    .filter((row) => {
      const profile = profileById.get(row.id);
      // profiles.roles is the source of truth for "is this account a worker";
      // a missing profile row (trigger hasn't caught up yet) is excluded.
      return profile?.roles?.includes("worker") ?? false;
    })
    .map((row) => toProvider(row, profileById.get(row.id), reviewsByWorkerId.get(row.id) ?? []));
}

async function getProviders(options: { forceRefresh?: boolean } = {}): Promise<MarketplaceProvider[]> {
  const isStale = Date.now() - cachedAt > CACHE_TTL_MS;

  if (options.forceRefresh || isStale) {
    cachedProviders = null;
  }

  if (cachedProviders) {
    return cachedProviders;
  }

  if (!inFlight) {
    inFlight = loadProviders()
      .then((providers) => {
        cachedProviders = providers;
        cachedAt = Date.now();
        return providers;
      })
      .finally(() => {
        inFlight = null;
      });
  }

  return inFlight;
}

function normalize(value: string) {
  return value.toLowerCase().trim();
}

export async function getMarketplaceCategories() {
  const providers = await getProviders();
  return categoryGroups.map((group) => ({
    ...group,
    providerCount: providers.filter((provider) => provider.categoryGroup === group.id).length,
  }));
}

export async function getMarketplaceProviders(): Promise<MarketplaceProvider[]> {
  return [...(await getProviders())];
}

export async function getMarketplaceProviderById(id: string): Promise<MarketplaceProvider | null> {
  const providers = await getProviders();
  return providers.find((provider) => provider.id === id) ?? null;
}

export async function getFeaturedProviders(): Promise<MarketplaceProvider[]> {
  const providers = await getProviders();
  return providers.filter((provider) => provider.featured || provider.verified).slice(0, 4);
}

export async function searchMarketplaceProviders(filters: {
  query?: string;
  categoryGroup?: string;
  category?: string;
  location?: string;
  serviceMode?: ServiceMode | "all";
  verifiedOnly?: boolean;
  availableOnly?: boolean;
  featuredOnly?: boolean;
  sort?: MarketplaceSearchSort;
}): Promise<MarketplaceProvider[]> {
  const providers = await getProviders();

  const query = normalize(filters.query ?? "");
  const location = normalize(filters.location ?? "");
  const categoryGroup = filters.categoryGroup ?? "all";
  const category = normalize(filters.category ?? "");
  const serviceMode = filters.serviceMode ?? "all";

  const filtered = providers.filter((provider) => {
    const haystack = normalize(
      [provider.name, provider.businessName, provider.category, provider.categoryGroup, provider.location, provider.about, provider.tags.join(" ")].join(" "),
    );

    const matchesQuery = !query || haystack.includes(query);
    const matchesCategoryGroup = categoryGroup === "all" || provider.categoryGroup === categoryGroup;
    const matchesCategory = !category || normalize(provider.category).includes(category);
    const matchesLocation = !location || normalize(provider.location).includes(location) || normalize(provider.serviceArea).includes(location);
    const matchesMode = serviceMode === "all" || provider.serviceMode === serviceMode || provider.serviceMode === "both";
    const matchesVerified = !filters.verifiedOnly || provider.verified;
    const matchesAvailability = !filters.availableOnly || provider.availableToday;
    const matchesFeatured = !filters.featuredOnly || provider.featured;

    return (
      matchesQuery &&
      matchesCategoryGroup &&
      matchesCategory &&
      matchesLocation &&
      matchesMode &&
      matchesVerified &&
      matchesAvailability &&
      matchesFeatured
    );
  });

  const sort = filters.sort ?? "recommended";

  return filtered.sort((left, right) => {
    switch (sort) {
      case "highest-rated":
        return right.ratingAverage - left.ratingAverage || right.ratingCount - left.ratingCount;
      case "most-reviewed":
        return right.ratingCount - left.ratingCount;
      case "closest":
        return left.distanceKm - right.distanceKm;
      case "lowest-price":
        return left.startingPrice - right.startingPrice;
      case "highest-price":
        return right.startingPrice - left.startingPrice;
      default:
        return Number(right.featured) - Number(left.featured) || Number(right.verified) - Number(left.verified) || right.ratingAverage - left.ratingAverage;
    }
  });
}

export async function updateProviderVerification(id: string, verified: boolean): Promise<MarketplaceProvider | null> {
  const { error } = await supabase.from("worker_profiles").update({ verified }).eq("id", id);

  if (error) {
    return null;
  }

  await getProviders({ forceRefresh: true });
  return getMarketplaceProviderById(id);
}
