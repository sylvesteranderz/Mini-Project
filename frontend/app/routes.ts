import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("signup", "routes/signup.tsx"),
  route("login", "routes/login.tsx"),
  route("onboarding/worker", "routes/onboarding.worker.tsx"),
  route("search", "routes/browse.tsx"),
  route("favorites", "routes/favorites.tsx"),
  route("admin", "routes/admin.tsx"),
  route("worker/:workerId", "routes/worker.$workerId.tsx"),
  route("booking/new/:workerId", "routes/request.tsx"),
  route("bookings", "routes/my-bookings.tsx"),
  route("bookings/:id", "routes/booking.$id.tsx"),
  route("chat/:bookingId", "routes/chats.tsx"),
  route("profile", "routes/profile.tsx"),
  route("profile/posts/new", "routes/post-job.tsx"),
  route("notifications", "routes/notifications.tsx"),
  route("dashboard", "routes/provider-dashboard.tsx"),
] satisfies RouteConfig;