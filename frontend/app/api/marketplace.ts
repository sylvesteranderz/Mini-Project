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

const providers: MarketplaceProvider[] = [
  {
    id: "provider-kwame-plumbing",
    name: "Kwame Mensah",
    businessName: "Apex Plumbing Co.",
    categoryGroup: "home-services",
    category: "Plumber",
    location: "East Legon, Accra",
    phone: "+233244111222",
    distanceKm: 2.4,
    ratingAverage: 4.9,
    ratingCount: 128,
    startingPrice: 150,
    availableToday: true,
    verified: true,
    featured: true,
    favorite: false,
    serviceMode: "on-demand",
    locationType: "customer location",
    responseTime: "12 min",
    yearsExperience: 9,
    coverImage:
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    about: "Fast-response plumbing for urgent repairs, fittings, and same-day home visits.",
    serviceArea: "East Legon, Cantonments, Airport, Madina",
    tags: ["Emergency", "Verified", "Same-day"],
    services: [
      {
        name: "Leak inspection",
        description: "Find the source of leaks and get a clear fix plan.",
        duration: "1 hour",
        priceFrom: 150,
        bookingType: "Request Service",
        locationType: "customer location",
      },
      {
        name: "Tap replacement",
        description: "Replace worn taps and fittings with clean finish work.",
        duration: "45 minutes",
        priceFrom: 180,
        bookingType: "Request Service",
        locationType: "customer location",
      },
      {
        name: "Bathroom fitting",
        description: "Full bathroom pipe work and fixture installation.",
        duration: "Half day",
        priceFrom: 500,
        bookingType: "Request Service",
        locationType: "customer location",
      },
    ],
    availability: [
      { day: "Mon-Fri", hours: "8:00 AM - 6:00 PM", status: "Open" },
      { day: "Sat", hours: "9:00 AM - 3:00 PM", status: "Open" },
      { day: "Sun", hours: "Closed" },
    ],
    gallery: [
      {
        id: "kwame-gallery-1",
        url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
        caption: "Bathroom pipe reroute and mixer installation.",
      },
      {
        id: "kwame-gallery-2",
        url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
        caption: "Leak repair on a busy weekday morning.",
      },
    ],
    reviews: [
      {
        id: "kwame-review-1",
        author: "Akosua",
        rating: 5,
        comment: "Came early, fixed the issue quickly, and explained everything clearly.",
        date: "2026-07-18",
      },
      {
        id: "kwame-review-2",
        author: "Samuel",
        rating: 5,
        comment: "Responsive and professional. The pricing was clear before he arrived.",
        date: "2026-07-11",
      },
    ],
  },
  {
    id: "provider-mubarak-barber",
    name: "Mubarak Ali",
    businessName: "Mubarak Cuts Studio",
    categoryGroup: "beauty-wellness",
    category: "Barber",
    location: "Tema Community 9",
    phone: "+233201223344",
    distanceKm: 3.1,
    ratingAverage: 4.8,
    ratingCount: 84,
    startingPrice: 50,
    availableToday: true,
    verified: true,
    featured: true,
    favorite: true,
    serviceMode: "appointment",
    locationType: "provider location",
    responseTime: "5 min",
    yearsExperience: 7,
    coverImage:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1400&q=80",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    about: "Sharp fades, beard trims, and private appointment slots for clients who want a clean finish.",
    serviceArea: "Tema, Sakumono, Spintex",
    tags: ["Book ahead", "Verified", "Featured"],
    services: [
      {
        name: "Haircut",
        description: "Classic cut with a sharp finish.",
        duration: "30 minutes",
        priceFrom: 50,
        bookingType: "Book",
        locationType: "provider location",
      },
      {
        name: "Fade + beard line-up",
        description: "Fade, beard shaping, and styling.",
        duration: "45 minutes",
        priceFrom: 80,
        bookingType: "Book",
        locationType: "provider location",
      },
      {
        name: "Home service",
        description: "Appointment visit at your preferred location.",
        duration: "1 hour",
        priceFrom: 120,
        bookingType: "Either",
        locationType: "either",
      },
    ],
    availability: [
      { day: "Mon-Sat", hours: "9:00 AM - 8:00 PM", status: "Open" },
      { day: "Sun", hours: "10:00 AM - 2:00 PM", status: "Limited" },
    ],
    gallery: [
      {
        id: "mubarak-gallery-1",
        url: "https://images.unsplash.com/photo-1621607512214-6825df02f0f1?auto=format&fit=crop&w=900&q=80",
        caption: "Fresh taper fade with a clean beard line-up.",
      },
      {
        id: "mubarak-gallery-2",
        url: "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=80",
        caption: "Private studio waiting area and grooming station.",
      },
    ],
    reviews: [
      {
        id: "mubarak-review-1",
        author: "Nana",
        rating: 5,
        comment: "Professional, punctual, and the cut was exactly what I wanted.",
        date: "2026-07-21",
      },
    ],
  },
  {
    id: "provider-ama-cleaning",
    name: "Ama Serwaa",
    businessName: "Sparkle Home Care",
    categoryGroup: "home-services",
    category: "Cleaner",
    location: "Madina, Accra",
    phone: "+233550334455",
    distanceKm: 4.2,
    ratingAverage: 4.7,
    ratingCount: 61,
    startingPrice: 180,
    availableToday: false,
    verified: false,
    featured: false,
    favorite: false,
    serviceMode: "on-demand",
    locationType: "customer location",
    responseTime: "18 min",
    yearsExperience: 5,
    coverImage:
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1400&q=80",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    about: "Deep cleaning for apartments, move-outs, and after-event tidy-ups.",
    serviceArea: "Madina, East Legon, Legon, Adenta",
    tags: ["On-demand", "Home care"],
    services: [
      {
        name: "One-bedroom clean",
        description: "Full tidy-up for small apartments.",
        duration: "2 hours",
        priceFrom: 180,
        bookingType: "Request Service",
        locationType: "customer location",
      },
      {
        name: "Move-out clean",
        description: "Deep clean before handover or relocation.",
        duration: "Half day",
        priceFrom: 320,
        bookingType: "Request Service",
        locationType: "customer location",
      },
    ],
    availability: [
      { day: "Mon-Fri", hours: "8:30 AM - 5:30 PM", status: "Open" },
      { day: "Sat", hours: "9:00 AM - 2:00 PM", status: "Open" },
    ],
    gallery: [
      {
        id: "ama-gallery-1",
        url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80",
        caption: "Post-renovation cleaning for a 2-bedroom apartment.",
      },
    ],
    reviews: [
      {
        id: "ama-review-1",
        author: "Esi",
        rating: 4,
        comment: "Reliable team and very thorough with the cleanup.",
        date: "2026-07-14",
      },
    ],
  },
  {
    id: "provider-joel-mechanic",
    name: "Joel Tetteh",
    businessName: "RoadFix Garage",
    categoryGroup: "automotive",
    category: "Mechanic",
    location: "Spintex Road",
    phone: "+233244678901",
    distanceKm: 5.6,
    ratingAverage: 4.9,
    ratingCount: 96,
    startingPrice: 220,
    availableToday: true,
    verified: true,
    featured: false,
    favorite: false,
    serviceMode: "on-demand",
    locationType: "customer location",
    responseTime: "14 min",
    yearsExperience: 12,
    coverImage:
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1400&q=80",
    avatarUrl:
      "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=400&q=80",
    about: "Mobile diagnostics, roadside fixes, and full garage maintenance for daily drivers.",
    serviceArea: "Spintex, Nungua, Teshie, La",
    tags: ["Mobile", "Diagnostic", "Verified"],
    services: [
      {
        name: "Diagnostic check",
        description: "Quick assessment for warning lights and unusual sounds.",
        duration: "45 minutes",
        priceFrom: 220,
        bookingType: "Request Service",
        locationType: "customer location",
      },
      {
        name: "Roadside jump start",
        description: "Battery rescue and start-up support.",
        duration: "30 minutes",
        priceFrom: 120,
        bookingType: "Request Service",
        locationType: "customer location",
      },
    ],
    availability: [
      { day: "Mon-Sat", hours: "7:30 AM - 7:00 PM", status: "Open" },
      { day: "Sun", hours: "On call", status: "Limited" },
    ],
    gallery: [
      {
        id: "joel-gallery-1",
        url: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=900&q=80",
        caption: "Front-end brake service and inspection bay.",
      },
    ],
    reviews: [
      {
        id: "joel-review-1",
        author: "Kofi",
        rating: 5,
        comment: "Solved the issue on-site and kept me updated throughout.",
        date: "2026-07-22",
      },
    ],
  },
  {
    id: "provider-joy-photography",
    name: "Joy Osei",
    businessName: "Frame & Focus Studio",
    categoryGroup: "professional-services",
    category: "Photographer",
    location: "Osu, Accra",
    phone: "+233244909090",
    distanceKm: 1.7,
    ratingAverage: 4.8,
    ratingCount: 72,
    startingPrice: 400,
    availableToday: true,
    verified: true,
    featured: true,
    favorite: false,
    serviceMode: "appointment",
    locationType: "provider location",
    responseTime: "9 min",
    yearsExperience: 6,
    coverImage:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    about: "Portraits, product shoots, and event coverage with polished editing and delivery.",
    serviceArea: "Osu, Airport, Ridge, Cantonments",
    tags: ["Studio", "Events", "Featured"],
    services: [
      {
        name: "Portrait session",
        description: "Guided studio portraits for professionals and families.",
        duration: "1 hour",
        priceFrom: 400,
        bookingType: "Book",
        locationType: "provider location",
      },
      {
        name: "Event coverage",
        description: "Half-day coverage for launches, weddings, and gatherings.",
        duration: "4 hours",
        priceFrom: 1500,
        bookingType: "Book",
        locationType: "either",
      },
    ],
    availability: [
      { day: "Tue-Sat", hours: "10:00 AM - 6:00 PM", status: "Open" },
      { day: "Sun", hours: "By request", status: "Limited" },
    ],
    gallery: [
      {
        id: "joy-gallery-1",
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
        caption: "Corporate headshots with neutral studio lighting.",
      },
      {
        id: "joy-gallery-2",
        url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
        caption: "Outdoor lifestyle portrait session.",
      },
    ],
    reviews: [
      {
        id: "joy-review-1",
        author: "Mina",
        rating: 5,
        comment: "Beautiful light, quick delivery, and excellent direction on set.",
        date: "2026-07-10",
      },
    ],
  },
  {
    id: "provider-evelyn-tutor",
    name: "Evelyn Addo",
    businessName: "Bright Path Tutors",
    categoryGroup: "professional-services",
    category: "Tutor",
    location: "Legon",
    phone: "+233244456789",
    distanceKm: 3.9,
    ratingAverage: 4.9,
    ratingCount: 54,
    startingPrice: 90,
    availableToday: false,
    verified: true,
    featured: false,
    favorite: true,
    serviceMode: "appointment",
    locationType: "either",
    responseTime: "22 min",
    yearsExperience: 10,
    coverImage:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
    avatarUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
    about: "One-on-one tutoring for exam prep, math, and science support with simple lesson plans.",
    serviceArea: "Legon, Madina, Adenta, East Legon",
    tags: ["Exam prep", "Online", "Highly rated"],
    services: [
      {
        name: "Math tutoring",
        description: "Private support with homework and exam revision.",
        duration: "1 hour",
        priceFrom: 90,
        bookingType: "Book",
        locationType: "either",
      },
      {
        name: "Science revision pack",
        description: "Structured revision session with practice questions.",
        duration: "90 minutes",
        priceFrom: 140,
        bookingType: "Book",
        locationType: "either",
      },
    ],
    availability: [
      { day: "Mon-Thu", hours: "4:00 PM - 8:30 PM", status: "Open" },
      { day: "Sat", hours: "9:00 AM - 1:00 PM", status: "Open" },
    ],
    gallery: [
      {
        id: "evelyn-gallery-1",
        url: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=80",
        caption: "Focused tutoring session with clear visual aids.",
      },
    ],
    reviews: [
      {
        id: "evelyn-review-1",
        author: "Jeffery",
        rating: 5,
        comment: "Very patient and structured. Helped me improve quickly.",
        date: "2026-07-05",
      },
    ],
  },
];

function normalize(value: string) {
  return value.toLowerCase().trim();
}

export function getMarketplaceCategories() {
  return categoryGroups.map((group) => ({
    ...group,
    providerCount: providers.filter((provider) => provider.categoryGroup === group.id).length,
  }));
}

export function getMarketplaceProviders() {
  return [...providers];
}

export function getMarketplaceProviderById(id: string) {
  return providers.find((provider) => provider.id === id) ?? null;
}

export function getFeaturedProviders() {
  return providers.filter((provider) => provider.featured || provider.verified).slice(0, 4);
}

export function searchMarketplaceProviders(filters: {
  query?: string;
  categoryGroup?: string;
  category?: string;
  location?: string;
  serviceMode?: ServiceMode | "all";
  verifiedOnly?: boolean;
  availableOnly?: boolean;
  featuredOnly?: boolean;
  sort?: MarketplaceSearchSort;
}) {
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
