import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("signup", "routes/signup.tsx"),
  route("login", "routes/login.tsx"),
  route("browse", "routes/browse.tsx"),
  route("providers/:providerId", "routes/profile.tsx"),
  route("book/:providerId", "routes/request.tsx"),
  route("bookings", "routes/my-bookings.tsx"),
  route("dashboard", "routes/provider-dashboard.tsx"),
  route("post-job", "routes/post-job.tsx"),
  route("chat/:bookingId", "routes/chats.tsx"),
] satisfies RouteConfig;