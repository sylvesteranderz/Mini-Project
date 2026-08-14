export type Role = "customer" | "worker";

export type VerificationStatus = "unverified" | "pending" | "verified";

export type BookingStatus =
  | "requested"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  roles: Role[];
  createdAt: string;
};

export type WorkerProfile = {
  userId: string;
  category: string;
  bio: string;
  yearsExperience: number;
  serviceArea: { town: string; radiusKm: number };
  priceGuide: { label: string; priceFrom: number }[];
  verificationStatus: VerificationStatus;
  ratingAverage: number;
  ratingCount: number;
  workingHours: { day: string; start: string; end: string }[];
};

export type Booking = {
  id: string;
  customerId: string;
  workerId: string;
  category: string;
  serviceName?: string;
  serviceMode?: "appointment" | "on-demand";
  description: string;
  location?: string;
  attachmentUrls: string[];
  requestedTime: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
};

export type Message = {
  id: string;
  bookingId: string;
  senderId: string;
  text?: string;
  attachmentUrl?: string;
  sentAt: string;
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  href?: string;
  createdAt: string;
  read: boolean;
};

export type DemoWorker = {
  id: string;
  name: string;
  phone: string;
  whatsappPhone: string;
  avatarUrl: string;
  category: string;
  town: string;
  radiusKm: number;
  ratingAverage: number;
  ratingCount: number;
  priceFrom: number;
  availableToday: boolean;
  verificationStatus: VerificationStatus;
  bio: string;
  yearsExperience: number;
  priceGuide: { label: string; priceFrom: number }[];
  workingHours: { day: string; start: string; end: string }[];
  portfolio: {
    id: string;
    mediaUrl: string;
    caption: string;
    categoryTag?: string;
  }[];
  reviews: { id: string; author: string; rating: number; comment: string }[];
};

export type SignUpInput = {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
};

type StoredUser = User & { password: string };

const STORAGE_KEYS = {
  users: "localfix.users",
  session: "localfix.session",
  workerProfiles: "localfix.workerProfiles",
  bookings: "localfix.bookings",
  messages: "localfix.messages",
  notifications: "localfix.notifications",
} as const;

const categories = [
  "plumbing",
  "electrical",
  "barbering",
  "hairdressing",
  "mechanics",
  "cleaning",
  "painting",
  "carpentry",
];

const demoWorkers: DemoWorker[] = [
  {
    id: "demo-worker-1",
    name: "Kwame Mensah",
    phone: "+233244111222",
    whatsappPhone: "+233244111222",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    category: "plumbing",
    town: "East Legon",
    radiusKm: 18,
    ratingAverage: 4.9,
    ratingCount: 128,
    priceFrom: 120,
    availableToday: true,
    verificationStatus: "verified",
    bio: "Fast-response plumber for urgent repairs, bathroom installs, and leak fixes.",
    yearsExperience: 9,
    priceGuide: [
      { label: "Tap replacement", priceFrom: 120 },
      { label: "Leak inspection", priceFrom: 150 },
      { label: "Bathroom fitting", priceFrom: 500 },
    ],
    workingHours: [
      { day: "Mon-Sat", start: "08:00", end: "18:00" },
      { day: "Sun", start: "10:00", end: "14:00" },
    ],
    portfolio: [
      {
        id: "plumb-1",
        mediaUrl:
          "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
        caption: "Bathroom pipe reroute and new mixer installation.",
        categoryTag: "bathroom",
      },
      {
        id: "plumb-2",
        mediaUrl:
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
        caption: "Leak repair on a busy weekday morning.",
        categoryTag: "emergency",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Akosua",
        rating: 5,
        comment: "Came early, fixed the issue quickly, and explained everything clearly.",
      },
    ],
  },
  {
    id: "demo-worker-2",
    name: "Mubarak Ali",
    phone: "+233201223344",
    whatsappPhone: "+233201223344",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    category: "barbering",
    town: "Tema",
    radiusKm: 10,
    ratingAverage: 4.8,
    ratingCount: 84,
    priceFrom: 50,
    availableToday: true,
    verificationStatus: "verified",
    bio: "Sharp fades, beard trims, and house-call grooming for busy clients.",
    yearsExperience: 7,
    priceGuide: [
      { label: "Haircut", priceFrom: 50 },
      { label: "Fade + beard line-up", priceFrom: 80 },
      { label: "Home service", priceFrom: 120 },
    ],
    workingHours: [{ day: "Mon-Sat", start: "09:00", end: "20:00" }],
    portfolio: [
      {
        id: "barber-1",
        mediaUrl:
          "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=800&q=80",
        caption: "Fresh taper fade with a clean beard line-up.",
        categoryTag: "fade",
      },
    ],
    reviews: [
      {
        id: "r2",
        author: "Nana",
        rating: 5,
        comment: "Professional, punctual, and the cut was exactly what I wanted.",
      },
    ],
  },
  {
    id: "demo-worker-3",
    name: "Ama Serwaa",
    phone: "+233550334455",
    whatsappPhone: "+233550334455",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    category: "cleaning",
    town: "Madina",
    radiusKm: 20,
    ratingAverage: 4.7,
    ratingCount: 61,
    priceFrom: 180,
    availableToday: false,
    verificationStatus: "pending",
    bio: "Deep cleaning for apartments, move-outs, and after-event tidy-ups.",
    yearsExperience: 5,
    priceGuide: [
      { label: "One-bedroom clean", priceFrom: 180 },
      { label: "Move-out clean", priceFrom: 320 },
      { label: "Office tidy-up", priceFrom: 450 },
    ],
    workingHours: [
      { day: "Mon-Fri", start: "08:30", end: "17:30" },
      { day: "Sat", start: "09:00", end: "14:00" },
    ],
    portfolio: [
      {
        id: "clean-1",
        mediaUrl:
          "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80",
        caption: "Post-renovation cleaning for a 2-bedroom apartment.",
        categoryTag: "deep-clean",
      },
    ],
    reviews: [
      {
        id: "r3",
        author: "Esi",
        rating: 4,
        comment: "Reliable team and very thorough with the cleanup.",
      },
    ],
  },
];

function isBrowser() {
  return typeof window !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) {
    return fallback;
  }

  const raw = window.localStorage.getItem(key);
  if (!raw) {
    return fallback;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function stripPassword(user: StoredUser): User {
  const { password: _password, ...publicUser } = user;
  return publicUser;
}

function getUsers(): StoredUser[] {
  return readJson<StoredUser[]>(STORAGE_KEYS.users, [
    {
      id: "demo-customer",
      name: "Ama Boateng",
      email: "ama@example.com",
      phone: "+233244000111",
      avatarUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      roles: ["customer", "worker"],
      createdAt: new Date().toISOString(),
      password: "password123",
    },
  ]);
}

function setUsers(users: StoredUser[]) {
  writeJson(STORAGE_KEYS.users, users);
}

function getWorkerProfiles() {
  return readJson<Record<string, WorkerProfile>>(STORAGE_KEYS.workerProfiles, {});
}

function setWorkerProfiles(profiles: Record<string, WorkerProfile>) {
  writeJson(STORAGE_KEYS.workerProfiles, profiles);
}

function getSessionUserId() {
  return readJson<{ userId: string } | null>(STORAGE_KEYS.session, null)?.userId ?? null;
}

export function setSessionUserId(userId: string | null) {
  if (!isBrowser()) {
    return;
  }

  if (userId) {
    writeJson(STORAGE_KEYS.session, { userId });
  } else {
    window.localStorage.removeItem(STORAGE_KEYS.session);
  }
}

export function syncUserToMockStore(user: User | null) {
  if (!user) {
    setSessionUserId(null);
    return;
  }
  setSessionUserId(user.id);
  const users = getUsers();
  const index = users.findIndex((u) => u.id === user.id);
  if (index >= 0) {
    users[index] = { ...users[index], ...user };
    setUsers(users);
  } else {
    setUsers([...users, { ...user, password: "" }]);
  }
}

function getBookings() {
  return readJson<Booking[]>(STORAGE_KEYS.bookings, []);
}

function setBookings(bookings: Booking[]) {
  writeJson(STORAGE_KEYS.bookings, bookings);
}

function getMessages() {
  return readJson<Message[]>(STORAGE_KEYS.messages, []);
}

function setMessages(messages: Message[]) {
  writeJson(STORAGE_KEYS.messages, messages);
}

function getNotifications() {
  return readJson<NotificationItem[]>(STORAGE_KEYS.notifications, [
    {
      id: uid("note"),
      title: "Welcome to LocalFix",
      body: "Start with your profile setup so customers can trust your services.",
      createdAt: new Date().toISOString(),
      read: false,
      href: "/profile",
    },
  ]);
}

function setNotifications(items: NotificationItem[]) {
  writeJson(STORAGE_KEYS.notifications, items);
}

export function getCategories() {
  return categories;
}

export function getDemoWorkers() {
  const profiles = getWorkerProfiles();

  const customWorkers = Object.entries(profiles).map(([userId, profile]) => {
    const user = getUsers().find((entry) => entry.id === userId);
    return {
      id: userId,
      name: user?.name ?? "LocalFix worker",
      phone: user?.phone ?? "+233000000000",
      whatsappPhone: user?.phone ?? "+233000000000",
      avatarUrl:
        user?.avatarUrl ??
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      category: profile.category,
      town: profile.serviceArea.town,
      radiusKm: profile.serviceArea.radiusKm,
      ratingAverage: profile.ratingAverage,
      ratingCount: profile.ratingCount,
      priceFrom: profile.priceGuide[0]?.priceFrom ?? 0,
      availableToday: true,
      verificationStatus: profile.verificationStatus,
      bio: profile.bio,
      yearsExperience: profile.yearsExperience,
      priceGuide: profile.priceGuide,
      workingHours: profile.workingHours,
      portfolio: [],
      reviews: [],
    } satisfies DemoWorker;
  });

  return [...customWorkers, ...demoWorkers];
}

export function getWorkerById(id: string) {
  return getDemoWorkers().find((worker) => worker.id === id) ?? null;
}

export function getCurrentUser() {
  const userId = getSessionUserId();
  if (!userId) {
    return null;
  }

  return getUsers().find((user) => user.id === userId) ?? null;
}

export function getCurrentWorkerProfile(userId?: string) {
  const resolvedUserId = userId ?? getSessionUserId();
  if (!resolvedUserId) {
    return null;
  }

  return getWorkerProfiles()[resolvedUserId] ?? null;
}

export async function signUp(input: SignUpInput) {
  const users = getUsers();
  const existing = users.find((user) => user.email.toLowerCase() === input.email.toLowerCase());

  if (existing) {
    throw new Error("An account with that email already exists.");
  }

  const user: StoredUser = {
    id: uid("user"),
    name: input.name,
    email: input.email,
    phone: input.phone,
    roles: [input.role],
    createdAt: new Date().toISOString(),
    password: input.password,
  };

  setUsers([...users, user]);
  setSessionUserId(user.id);

  if (input.role === "worker") {
    const profiles = getWorkerProfiles();
    profiles[user.id] = {
      userId: user.id,
      category: "plumbing",
      bio: "I help people around my area with reliable service and clear communication.",
      yearsExperience: 1,
      serviceArea: { town: "Accra", radiusKm: 10 },
      priceGuide: [{ label: "Starter visit", priceFrom: 100 }],
      verificationStatus: "unverified",
      ratingAverage: 0,
      ratingCount: 0,
      workingHours: [{ day: "Mon-Fri", start: "08:00", end: "17:00" }],
    };
    setWorkerProfiles(profiles);
  }

  return { user: stripPassword(user), workerProfile: getCurrentWorkerProfile(user.id) };
}

export async function logIn(email: string, password: string) {
  const user = getUsers().find(
    (entry) => entry.email.toLowerCase() === email.toLowerCase() && entry.password === password,
  );

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  setSessionUserId(user.id);
  return { user: stripPassword(user), workerProfile: getCurrentWorkerProfile(user.id) };
}

export async function logOut() {
  setSessionUserId(null);
}

export async function resetPassword(email: string) {
  const user = getUsers().find((entry) => entry.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    throw new Error("No account matches that email.");
  }

  return true;
}

export async function updateMe(patch: Partial<Pick<User, "name" | "phone" | "avatarUrl" | "roles">>) {
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error("You must be signed in.");
  }

  const users = getUsers();
  const nextUsers = users.map((user) =>
    user.id === userId ? { ...user, ...patch } : user,
  );
  setUsers(nextUsers);

  const updated = nextUsers.find((entry) => entry.id === userId);
  return updated ? stripPassword(updated) : null;
}

export async function updateWorkerProfile(input: Partial<WorkerProfile>) {
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error("You must be signed in.");
  }

  const profiles = getWorkerProfiles();
  const existing = profiles[userId] ?? {
    userId,
    category: "plumbing",
    bio: "",
    yearsExperience: 0,
    serviceArea: { town: "Accra", radiusKm: 10 },
    priceGuide: [],
    verificationStatus: "unverified" as VerificationStatus,
    ratingAverage: 0,
    ratingCount: 0,
    workingHours: [],
  };

  profiles[userId] = { ...existing, ...input };
  setWorkerProfiles(profiles);
  return profiles[userId];
}

export async function addRole(role: Role) {
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error("You must be signed in.");
  }

  const users = getUsers();
  const nextUsers = users.map((entry) =>
    entry.id === userId && !entry.roles.includes(role)
      ? { ...entry, roles: [...entry.roles, role] }
      : entry,
  );
  setUsers(nextUsers);

  if (role === "worker" && !getCurrentWorkerProfile(userId)) {
    const profiles = getWorkerProfiles();
    profiles[userId] = {
      userId,
      category: "plumbing",
      bio: "",
      yearsExperience: 0,
      serviceArea: { town: "Accra", radiusKm: 10 },
      priceGuide: [],
      verificationStatus: "unverified",
      ratingAverage: 0,
      ratingCount: 0,
      workingHours: [],
    };
    setWorkerProfiles(profiles);
  }

  const updated = nextUsers.find((entry) => entry.id === userId);
  return updated ? stripPassword(updated) : null;
}

export async function getMe() {
  const user = getCurrentUser();
  if (!user) {
    return null;
  }

  return {
    user,
    workerProfile: getCurrentWorkerProfile(user.id),
  };
}

export function getNotificationsList() {
  return getNotifications();
}

export async function markNotificationRead(id: string) {
  const items = getNotifications();
  setNotifications(items.map((item) => (item.id === id ? { ...item, read: true } : item)));
}

export function getBookingsForCurrentUser(role: "customer" | "worker" | "all" = "all") {
  const userId = getSessionUserId();
  if (!userId) {
    return [];
  }

  const bookings = getBookings();
  if (role === "customer") {
    return bookings.filter((booking) => booking.customerId === userId);
  }

  if (role === "worker") {
    return bookings.filter((booking) => booking.workerId === userId);
  }

  return bookings.filter(
    (booking) => booking.customerId === userId || booking.workerId === userId,
  );
}

export function getBookingById(id: string) {
  return getBookings().find((booking) => booking.id === id) ?? null;
}

export function getMessagesForBooking(id: string) {
  return getMessages().filter((message) => message.bookingId === id);
}

export async function createBooking(input: {
  workerId: string;
  category: string;
  serviceName?: string;
  serviceMode?: "appointment" | "on-demand";
  description: string;
  location?: string;
  requestedTime: string;
  attachmentUrls: string[];
}) {
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error("You must be signed in to book a worker.");
  }

  const bookings = getBookings();
  const booking: Booking = {
    id: uid("booking"),
    customerId: userId,
    workerId: input.workerId,
    category: input.category,
    serviceName: input.serviceName,
    serviceMode: input.serviceMode,
    description: input.description,
    location: input.location,
    attachmentUrls: input.attachmentUrls,
    requestedTime: input.requestedTime,
    status: "requested",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  setBookings([booking, ...bookings]);
  const notifications = getNotifications();
  setNotifications([
    {
      id: uid("note"),
      title: "Booking request sent",
      body: `Your ${input.category.toLowerCase()} request is waiting for provider review.`,
      createdAt: new Date().toISOString(),
      read: false,
      href: `/bookings/${booking.id}`,
    },
    ...notifications,
  ]);
  return booking;
}

export async function sendMessage(input: {
  bookingId: string;
  text?: string;
  attachmentUrl?: string;
}) {
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error("You must be signed in.");
  }

  const messages = getMessages();
  const message: Message = {
    id: uid("message"),
    bookingId: input.bookingId,
    senderId: userId,
    text: input.text,
    attachmentUrl: input.attachmentUrl,
    sentAt: new Date().toISOString(),
  };

  setMessages([...messages, message]);
  const notifications = getNotifications();
  setNotifications([
    {
      id: uid("note"),
      title: "New message sent",
      body: input.text ? input.text.slice(0, 80) : "A new attachment was shared in a conversation.",
      createdAt: new Date().toISOString(),
      read: false,
      href: `/chat/${input.bookingId}`,
    },
    ...notifications,
  ]);
  return message;
}

export function listAllDemoWorkers() {
  return getDemoWorkers();
}