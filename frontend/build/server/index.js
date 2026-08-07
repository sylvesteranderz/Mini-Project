import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { Link, Links, Meta, Navigate, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, UNSAFE_withErrorBoundaryProps, isRouteErrorResponse, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region ../node_modules/@react-router/dev/dist/config/defaults/entry.server.node.tsx
var entry_server_node_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	return new Promise((resolve, reject) => {
		let shellRendered = false;
		let userAgent = request.headers.get("user-agent");
		let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
		let timeoutId = setTimeout(() => abort(), 6e3);
		const { pipe, abort } = renderToPipeableStream(/* @__PURE__ */ jsx(ServerRouter, {
			context: routerContext,
			url: request.url
		}), {
			[readyOption]() {
				shellRendered = true;
				const body = new PassThrough({ final(callback) {
					clearTimeout(timeoutId);
					timeoutId = void 0;
					callback();
				} });
				const stream = createReadableStreamFromReadable(body);
				responseHeaders.set("Content-Type", "text/html");
				pipe(body);
				resolve(new Response(stream, {
					headers: responseHeaders,
					status: responseStatusCode
				}));
			},
			onShellError(error) {
				reject(error);
			},
			onError(error) {
				responseStatusCode = 500;
				if (shellRendered) console.error(error);
			}
		});
	});
}
//#endregion
//#region app/components/common/BrandMark.tsx
var sizeClasses = {
	sm: "h-8 w-8",
	md: "h-11 w-11",
	lg: "h-14 w-14"
};
function BrandMark({ size = "md", className = "" }) {
	return /* @__PURE__ */ jsx("img", {
		src: "/logo.webp",
		alt: "ServLink logo",
		className: `rounded-2xl object-cover ${sizeClasses[size]} ${className}`.trim()
	});
}
//#endregion
//#region app/components/layout/BottomTabBar.tsx
var tabs = [
	{
		to: "/",
		label: "Home"
	},
	{
		to: "/search",
		label: "Search"
	},
	{
		to: "/bookings",
		label: "Bookings"
	},
	{
		to: "/favorites",
		label: "Saved"
	},
	{
		to: "/notifications",
		label: "Alerts"
	}
];
function BottomTabBar() {
	const location = useLocation();
	return /* @__PURE__ */ jsx("nav", {
		className: "fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-primary)]/10 bg-[rgba(255,255,255,0.96)] px-3 py-3 shadow-[0_-8px_30px_rgba(31,41,55,0.08)] backdrop-blur lg:hidden",
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto grid max-w-7xl grid-cols-5 gap-2",
			children: tabs.map((tab) => {
				const active = location.pathname === tab.to || location.pathname.startsWith(`${tab.to}/`);
				return /* @__PURE__ */ jsx(Link, {
					to: tab.to,
					className: `rounded-full px-2 py-3 text-center text-xs font-semibold transition ${active ? "bg-[var(--color-primary)] text-white shadow-[0_8px_20px_rgba(19,111,99,0.16)]" : "text-slate-600 hover:bg-[var(--color-surface-muted)]"}`,
					children: tab.label
				}, tab.to);
			})
		})
	});
}
//#endregion
//#region app/api/mockStore.ts
var STORAGE_KEYS = {
	users: "localfix.users",
	session: "localfix.session",
	workerProfiles: "localfix.workerProfiles",
	bookings: "localfix.bookings",
	messages: "localfix.messages",
	notifications: "localfix.notifications"
};
function isBrowser$1() {
	return typeof window !== "undefined";
}
function readJson(key, fallback) {
	if (!isBrowser$1()) return fallback;
	const raw = window.localStorage.getItem(key);
	if (!raw) return fallback;
	try {
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
function writeJson(key, value) {
	if (!isBrowser$1()) return;
	window.localStorage.setItem(key, JSON.stringify(value));
}
function uid(prefix) {
	return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
function stripPassword(user) {
	const { password: _password, ...publicUser } = user;
	return publicUser;
}
function getUsers() {
	return readJson(STORAGE_KEYS.users, [{
		id: "demo-customer",
		name: "Ama Boateng",
		email: "ama@example.com",
		phone: "+233244000111",
		avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
		roles: ["customer", "worker"],
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		password: "password123"
	}]);
}
function setUsers(users) {
	writeJson(STORAGE_KEYS.users, users);
}
function getWorkerProfiles() {
	return readJson(STORAGE_KEYS.workerProfiles, {});
}
function setWorkerProfiles(profiles) {
	writeJson(STORAGE_KEYS.workerProfiles, profiles);
}
function getSessionUserId() {
	return readJson(STORAGE_KEYS.session, null)?.userId ?? null;
}
function setSessionUserId(userId) {
	if (!isBrowser$1()) return;
	if (userId) writeJson(STORAGE_KEYS.session, { userId });
	else window.localStorage.removeItem(STORAGE_KEYS.session);
}
function getBookings() {
	return readJson(STORAGE_KEYS.bookings, []);
}
function setBookings(bookings) {
	writeJson(STORAGE_KEYS.bookings, bookings);
}
function getMessages() {
	return readJson(STORAGE_KEYS.messages, []);
}
function setMessages(messages) {
	writeJson(STORAGE_KEYS.messages, messages);
}
function getNotifications() {
	return readJson(STORAGE_KEYS.notifications, [{
		id: uid("note"),
		title: "Welcome to LocalFix",
		body: "Start with your profile setup so customers can trust your services.",
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		read: false,
		href: "/profile"
	}]);
}
function setNotifications(items) {
	writeJson(STORAGE_KEYS.notifications, items);
}
function getCurrentUser() {
	const userId = getSessionUserId();
	if (!userId) return null;
	return getUsers().find((user) => user.id === userId) ?? null;
}
function getCurrentWorkerProfile(userId) {
	const resolvedUserId = userId ?? getSessionUserId();
	if (!resolvedUserId) return null;
	return getWorkerProfiles()[resolvedUserId] ?? null;
}
async function signUp(input) {
	const users = getUsers();
	if (users.find((user) => user.email.toLowerCase() === input.email.toLowerCase())) throw new Error("An account with that email already exists.");
	const user = {
		id: uid("user"),
		name: input.name,
		email: input.email,
		phone: input.phone,
		roles: [input.role],
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		password: input.password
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
			serviceArea: {
				town: "Accra",
				radiusKm: 10
			},
			priceGuide: [{
				label: "Starter visit",
				priceFrom: 100
			}],
			verificationStatus: "unverified",
			ratingAverage: 0,
			ratingCount: 0,
			workingHours: [{
				day: "Mon-Fri",
				start: "08:00",
				end: "17:00"
			}]
		};
		setWorkerProfiles(profiles);
	}
	return {
		user: stripPassword(user),
		workerProfile: getCurrentWorkerProfile(user.id)
	};
}
async function logIn(email, password) {
	const user = getUsers().find((entry) => entry.email.toLowerCase() === email.toLowerCase() && entry.password === password);
	if (!user) throw new Error("Invalid email or password.");
	setSessionUserId(user.id);
	return {
		user: stripPassword(user),
		workerProfile: getCurrentWorkerProfile(user.id)
	};
}
async function logOut() {
	setSessionUserId(null);
}
async function resetPassword(email) {
	if (!getUsers().find((entry) => entry.email.toLowerCase() === email.toLowerCase())) throw new Error("No account matches that email.");
	return true;
}
async function updateMe(patch) {
	const userId = getSessionUserId();
	if (!userId) throw new Error("You must be signed in.");
	const nextUsers = getUsers().map((user) => user.id === userId ? {
		...user,
		...patch
	} : user);
	setUsers(nextUsers);
	const updated = nextUsers.find((entry) => entry.id === userId);
	return updated ? stripPassword(updated) : null;
}
async function updateWorkerProfile(input) {
	const userId = getSessionUserId();
	if (!userId) throw new Error("You must be signed in.");
	const profiles = getWorkerProfiles();
	profiles[userId] = {
		...profiles[userId] ?? {
			userId,
			category: "plumbing",
			bio: "",
			yearsExperience: 0,
			serviceArea: {
				town: "Accra",
				radiusKm: 10
			},
			priceGuide: [],
			verificationStatus: "unverified",
			ratingAverage: 0,
			ratingCount: 0,
			workingHours: []
		},
		...input
	};
	setWorkerProfiles(profiles);
	return profiles[userId];
}
async function addRole(role) {
	const userId = getSessionUserId();
	if (!userId) throw new Error("You must be signed in.");
	const nextUsers = getUsers().map((entry) => entry.id === userId && !entry.roles.includes(role) ? {
		...entry,
		roles: [...entry.roles, role]
	} : entry);
	setUsers(nextUsers);
	if (role === "worker" && !getCurrentWorkerProfile(userId)) {
		const profiles = getWorkerProfiles();
		profiles[userId] = {
			userId,
			category: "plumbing",
			bio: "",
			yearsExperience: 0,
			serviceArea: {
				town: "Accra",
				radiusKm: 10
			},
			priceGuide: [],
			verificationStatus: "unverified",
			ratingAverage: 0,
			ratingCount: 0,
			workingHours: []
		};
		setWorkerProfiles(profiles);
	}
	const updated = nextUsers.find((entry) => entry.id === userId);
	return updated ? stripPassword(updated) : null;
}
function getNotificationsList() {
	return getNotifications();
}
async function markNotificationRead(id) {
	setNotifications(getNotifications().map((item) => item.id === id ? {
		...item,
		read: true
	} : item));
}
function getBookingsForCurrentUser(role = "all") {
	const userId = getSessionUserId();
	if (!userId) return [];
	const bookings = getBookings();
	if (role === "customer") return bookings.filter((booking) => booking.customerId === userId);
	if (role === "worker") return bookings.filter((booking) => booking.workerId === userId);
	return bookings.filter((booking) => booking.customerId === userId || booking.workerId === userId);
}
function getBookingById(id) {
	return getBookings().find((booking) => booking.id === id) ?? null;
}
function getMessagesForBooking(id) {
	return getMessages().filter((message) => message.bookingId === id);
}
async function createBooking(input) {
	const userId = getSessionUserId();
	if (!userId) throw new Error("You must be signed in to book a worker.");
	const bookings = getBookings();
	const booking = {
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
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	setBookings([booking, ...bookings]);
	const notifications = getNotifications();
	setNotifications([{
		id: uid("note"),
		title: "Booking request sent",
		body: `Your ${input.category.toLowerCase()} request is waiting for provider review.`,
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		read: false,
		href: `/bookings/${booking.id}`
	}, ...notifications]);
	return booking;
}
async function sendMessage(input) {
	const userId = getSessionUserId();
	if (!userId) throw new Error("You must be signed in.");
	const messages = getMessages();
	const message = {
		id: uid("message"),
		bookingId: input.bookingId,
		senderId: userId,
		text: input.text,
		attachmentUrl: input.attachmentUrl,
		sentAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	setMessages([...messages, message]);
	const notifications = getNotifications();
	setNotifications([{
		id: uid("note"),
		title: "New message sent",
		body: input.text ? input.text.slice(0, 80) : "A new attachment was shared in a conversation.",
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		read: false,
		href: `/chat/${input.bookingId}`
	}, ...notifications]);
	return message;
}
//#endregion
//#region app/context/NotificationContext.tsx
var NotificationContext = createContext(null);
function NotificationProvider({ children }) {
	const [notifications, setNotifications] = useState([]);
	const refresh = () => {
		setNotifications(getNotificationsList());
	};
	useEffect(() => {
		refresh();
	}, []);
	const value = useMemo(() => ({
		notifications,
		unreadCount: notifications.filter((item) => !item.read).length,
		push: ({ title, body, href }) => {
			const next = [{
				id: `note-${Math.random().toString(36).slice(2, 10)}`,
				title,
				body,
				href,
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				read: false
			}, ...notifications];
			setNotifications(next);
		},
		markRead: async (id) => {
			await markNotificationRead(id);
			refresh();
		},
		refresh
	}), [notifications]);
	return /* @__PURE__ */ jsx(NotificationContext.Provider, {
		value,
		children
	});
}
function useNotifications() {
	const context = useContext(NotificationContext);
	if (!context) throw new Error("useNotifications must be used within NotificationProvider");
	return context;
}
//#endregion
//#region app/context/AuthContext.tsx
var AuthContext = createContext(null);
function AuthProvider({ children }) {
	const [ready, setReady] = useState(false);
	const [user, setUser] = useState(null);
	const [workerProfile, setWorkerProfile] = useState(null);
	const refresh = () => {
		const currentUser = getCurrentUser();
		setUser(currentUser);
		setWorkerProfile(currentUser ? getCurrentWorkerProfile(currentUser.id) : null);
	};
	useEffect(() => {
		refresh();
		setReady(true);
	}, []);
	const value = useMemo(() => ({
		ready,
		user,
		workerProfile,
		login: async (email, password) => {
			await logIn(email, password);
			refresh();
		},
		signup: async (input) => {
			await signUp(input);
			refresh();
		},
		logout: async () => {
			await logOut();
			refresh();
		},
		resetUserPassword: async (email) => {
			await resetPassword(email);
		},
		updateAccount: async (patch) => {
			await updateMe(patch);
			refresh();
		},
		updateProfile: async (patch) => {
			await updateWorkerProfile(patch);
			refresh();
		},
		enableRole: async (role) => {
			await addRole(role);
			refresh();
		},
		refresh
	}), [
		ready,
		user,
		workerProfile
	]);
	return /* @__PURE__ */ jsx(AuthContext.Provider, {
		value,
		children
	});
}
function useAuthContext() {
	const context = useContext(AuthContext);
	if (!context) throw new Error("useAuthContext must be used within AuthProvider");
	return context;
}
//#endregion
//#region app/components/layout/Navbar.tsx
function Navbar() {
	const { user, ready, logout } = useAuthContext();
	const { notifications, unreadCount, markRead } = useNotifications();
	const location = useLocation();
	const menuRef = useRef(null);
	const [activeDropdown, setActiveDropdown] = useState(null);
	const compact = location.pathname.startsWith("/login") || location.pathname.startsWith("/signup");
	const activePath = location.pathname;
	const navItems = [
		{
			id: "discover",
			label: "Discover",
			to: "/search",
			icon: "◎"
		},
		{
			id: "saved",
			label: "Saved",
			to: "/favorites",
			icon: "🔖"
		},
		{
			id: "messages",
			label: "Messages",
			to: "/chats",
			icon: "💬"
		}
	];
	useEffect(() => {
		function handleOutsideClick(event) {
			if (menuRef.current && !menuRef.current.contains(event.target)) setActiveDropdown(null);
		}
		function handleEscape(event) {
			if (event.key === "Escape") setActiveDropdown(null);
		}
		document.addEventListener("mousedown", handleOutsideClick);
		document.addEventListener("keydown", handleEscape);
		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
			document.removeEventListener("keydown", handleEscape);
		};
	}, []);
	useEffect(() => {
		setActiveDropdown(null);
	}, [location.pathname]);
	const toggleNotifications = (event) => {
		event?.stopPropagation();
		setActiveDropdown((current) => current === "notifications" ? null : "notifications");
	};
	const toggleMenu = (event) => {
		event?.stopPropagation();
		setActiveDropdown((current) => current === "menu" ? null : "menu");
	};
	return /* @__PURE__ */ jsx("header", {
		className: "sticky top-0 z-20 border-b border-[var(--color-primary)]/10 bg-[rgba(250,250,248,0.95)] backdrop-blur",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ jsxs(Link, {
					to: "/",
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsx(BrandMark, {}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
						className: "font-display text-lg font-semibold tracking-tight text-slate-900",
						children: "LocalFix"
					}), /* @__PURE__ */ jsx("p", {
						className: "text-xs text-slate-500",
						children: "Real people. Real skills."
					})] })]
				}),
				!compact && /* @__PURE__ */ jsxs("nav", {
					className: "hidden min-w-0 flex-1 items-center justify-center px-6 md:flex md:flex-col md:gap-3",
					children: [/* @__PURE__ */ jsxs("label", {
						className: "flex w-full max-w-xl items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-[0_10px_25px_rgba(19,111,99,0.08)]",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm text-slate-500",
							children: "Search"
						}), /* @__PURE__ */ jsx("input", {
							type: "search",
							placeholder: "Electrician, plumber, barber, carpenter...",
							className: "w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none",
							"aria-label": "Search services"
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center justify-center gap-3 text-sm font-medium",
						children: [navItems.map((item) => {
							const isActive = item.to === "/search" ? activePath.startsWith("/search") || activePath === "/" : activePath.startsWith(item.to);
							return /* @__PURE__ */ jsxs(Link, {
								to: item.to,
								className: `flex items-center gap-2 rounded-full px-3 py-2 transition ${isActive ? "bg-slate-900 text-white" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`,
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-base",
									children: item.icon
								}), /* @__PURE__ */ jsx("span", { children: item.label })]
							}, item.id);
						}), /* @__PURE__ */ jsx(Link, {
							to: "/signup?role=worker&next=%2Fonboarding%2Fworker",
							className: "rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900",
							children: "Become a Provider"
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "relative flex items-center gap-2",
					ref: menuRef,
					children: [
						/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: (event) => toggleNotifications(event),
							onMouseDown: (event) => event.stopPropagation(),
							onClickCapture: (event) => event.stopPropagation(),
							"aria-expanded": activeDropdown === "notifications",
							"aria-haspopup": "menu",
							"aria-label": "Open notifications",
							className: "relative grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[var(--color-primary)]/30 hover:text-[var(--color-primary)]",
							children: [/* @__PURE__ */ jsx(BellIcon, {}), unreadCount > 0 && /* @__PURE__ */ jsx("span", { className: "absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[var(--color-error)] ring-2 ring-white" })]
						}),
						activeDropdown === "notifications" && /* @__PURE__ */ jsxs("div", {
							className: "absolute right-0 top-14 z-30 w-80 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(31,41,55,0.12)]",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between px-3 py-2",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
									className: "text-sm font-semibold text-slate-900",
									children: "Notifications"
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-xs text-slate-500",
									children: [unreadCount, " unread updates"]
								})] }), /* @__PURE__ */ jsx(Link, {
									to: "/notifications",
									onClick: () => setActiveDropdown(null),
									className: "text-xs font-semibold text-[var(--color-primary)] transition hover:text-[#11584f]",
									children: "View all"
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "max-h-80 space-y-1 overflow-auto px-1 pb-1",
								children: notifications.length > 0 ? notifications.slice(0, 5).map((notification) => {
									const content = /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ jsx("p", {
												className: "truncate text-sm font-semibold text-slate-900",
												children: notification.title
											}), /* @__PURE__ */ jsx("p", {
												className: "mt-1 line-clamp-2 text-sm text-slate-600",
												children: notification.body
											})]
										}), !notification.read && /* @__PURE__ */ jsx("span", { className: "mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-primary)]" })]
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-2 text-xs text-slate-500",
										children: new Intl.DateTimeFormat("en-GH", {
											dateStyle: "medium",
											timeStyle: "short"
										}).format(new Date(notification.createdAt))
									})] });
									const itemClasses = `block rounded-2xl px-3 py-3 text-left transition hover:bg-[var(--color-surface-muted)] ${notification.read ? "opacity-90" : "bg-[var(--color-primary)]/5"}`;
									return notification.href ? /* @__PURE__ */ jsx(Link, {
										to: notification.href,
										onClick: async () => {
											setNotificationOpen(false);
											await markRead(notification.id);
										},
										className: itemClasses,
										children: content
									}, notification.id) : /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: async () => {
											setNotificationOpen(false);
											await markRead(notification.id);
										},
										className: itemClasses,
										children: content
									}, notification.id);
								}) : /* @__PURE__ */ jsx("div", {
									className: "rounded-2xl px-3 py-6 text-center text-sm text-slate-600",
									children: "Your conversations and updates will appear here."
								})
							})]
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: (event) => toggleMenu(event),
							onMouseDown: (event) => event.stopPropagation(),
							onClickCapture: (event) => event.stopPropagation(),
							"aria-expanded": activeDropdown === "menu",
							"aria-haspopup": "menu",
							"aria-label": "Open menu",
							className: "grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-[var(--color-primary)]/30 hover:text-[var(--color-primary)]",
							children: /* @__PURE__ */ jsx(MenuIcon, {})
						}),
						activeDropdown === "menu" && /* @__PURE__ */ jsxs("div", {
							className: "absolute right-0 top-14 z-30 w-56 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(31,41,55,0.12)]",
							children: [
								ready && user && /* @__PURE__ */ jsxs("div", {
									className: "px-3 py-2",
									children: [/* @__PURE__ */ jsx("p", {
										className: "text-sm font-semibold text-slate-900",
										children: user.name
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs text-slate-500",
										children: user.roles.join(" / ")
									})]
								}),
								/* @__PURE__ */ jsx(MenuLink, {
									to: "/login",
									onClick: () => setActiveDropdown(null),
									children: "Log in"
								}),
								/* @__PURE__ */ jsx(MenuLink, {
									to: "/signup",
									onClick: () => setActiveDropdown(null),
									children: "Sign up"
								}),
								/* @__PURE__ */ jsx(MenuLink, {
									to: "/#support",
									onClick: () => setActiveDropdown(null),
									children: "Help Center"
								}),
								ready && user && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(MenuLink, {
									to: "/profile",
									onClick: () => setActiveDropdown(null),
									children: "Profile"
								}), /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => {
										setActiveDropdown(null);
										logout();
									},
									className: "flex w-full items-center rounded-2xl px-3 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-[var(--color-surface-muted)]",
									children: "Sign out"
								})] })
							]
						})
					]
				})
			]
		})
	});
}
function MenuLink({ to, children, onClick }) {
	return /* @__PURE__ */ jsx(Link, {
		to,
		onClick,
		className: "flex items-center rounded-2xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-primary)]",
		children
	});
}
function BellIcon() {
	return /* @__PURE__ */ jsxs("svg", {
		"aria-hidden": "true",
		viewBox: "0 0 24 24",
		fill: "none",
		className: "h-5 w-5 stroke-current",
		children: [/* @__PURE__ */ jsx("path", {
			d: "M15 17H9m9-5V11a6 6 0 10-12 0v1c0 2.2-.7 3.8-1.5 5h15c-.8-1.2-1.5-2.8-1.5-5z",
			strokeWidth: "1.8",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		}), /* @__PURE__ */ jsx("path", {
			d: "M10 19a2 2 0 004 0",
			strokeWidth: "1.8",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})]
	});
}
function MenuIcon() {
	return /* @__PURE__ */ jsx("svg", {
		"aria-hidden": "true",
		viewBox: "0 0 24 24",
		fill: "none",
		className: "h-5 w-5 stroke-current",
		children: /* @__PURE__ */ jsx("path", {
			d: "M4 7h16M4 12h16M4 17h16",
			strokeWidth: "1.8",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		})
	});
}
//#endregion
//#region app/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({
	ErrorBoundary: () => ErrorBoundary,
	Layout: () => Layout,
	default: () => root_default,
	links: () => links,
	meta: () => meta
});
var links = () => [
	{
		rel: "icon",
		href: "/logo.webp",
		type: "image/webp"
	},
	{
		rel: "apple-touch-icon",
		href: "/logo.webp"
	},
	{
		rel: "preconnect",
		href: "https://fonts.googleapis.com"
	},
	{
		rel: "preconnect",
		href: "https://fonts.gstatic.com",
		crossOrigin: "anonymous"
	},
	{
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Sora:wght@600..800&family=Plus+Jakarta+Sans:wght@400..800&display=swap"
	}
];
var meta = () => [{ title: "ServLink" }, {
	name: "description",
	content: "ServLink helps people quickly find and book trusted local professionals for everyday services."
}];
function Layout({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		className: "bg-[#FAFAF8] text-slate-800",
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			}),
			/* @__PURE__ */ jsx(Meta, {}),
			/* @__PURE__ */ jsx(Links, {})
		] }), /* @__PURE__ */ jsxs("body", { children: [
			children,
			/* @__PURE__ */ jsx(ScrollRestoration, {}),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
}
var root_default = UNSAFE_withComponentProps(function App() {
	return /* @__PURE__ */ jsx(AuthProvider, { children: /* @__PURE__ */ jsx(NotificationProvider, { children: /* @__PURE__ */ jsx(AppShell, {}) }) });
});
function AppShell() {
	const location = useLocation();
	const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-[var(--color-bg)] text-[var(--color-dark)]",
		children: [
			!isAuthPage && /* @__PURE__ */ jsx(Navbar, {}),
			/* @__PURE__ */ jsx("main", {
				className: "mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:pb-8 lg:pt-6",
				children: /* @__PURE__ */ jsx(Outlet, {})
			}),
			!isAuthPage && /* @__PURE__ */ jsx(BottomTabBar, {})
		]
	});
}
var ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary({ error }) {
	let message = "Oops!";
	let details = "An unexpected error occurred.";
	let stack;
	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "404" : "Error";
		details = error.status === 404 ? "The requested page could not be found." : error.statusText || details;
	}
	return /* @__PURE__ */ jsx("main", {
		className: "mx-auto flex min-h-screen max-w-2xl items-center px-4 py-16 text-[var(--color-dark)]",
		children: /* @__PURE__ */ jsxs("div", {
			className: "w-full rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsx(BrandMark, { size: "sm" }), /* @__PURE__ */ jsx("p", {
						className: "text-sm uppercase tracking-[0.3em] text-[var(--color-primary)]",
						children: "ServLink"
					})]
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "mt-3 text-4xl font-semibold text-slate-900",
					children: message
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-3 text-sm leading-6 text-slate-600",
					children: details
				}),
				stack
			]
		})
	});
});
//#endregion
//#region app/api/marketplace.ts
var categoryGroups = [
	{
		id: "beauty-wellness",
		title: "Beauty & Wellness",
		description: "Barbers, salons, nails, massage, and personal care.",
		icon: "✦",
		searchHint: "barber, salon, nails, massage",
		categories: [
			"barber",
			"hair salon",
			"nail technician",
			"makeup artist",
			"massage therapist"
		]
	},
	{
		id: "home-services",
		title: "Home Services",
		description: "Plumbers, electricians, cleaners, and repair experts.",
		icon: "⌂",
		searchHint: "plumber, electrician, cleaner, handyman",
		categories: [
			"plumber",
			"electrician",
			"cleaner",
			"handyman",
			"ac technician"
		]
	},
	{
		id: "automotive",
		title: "Automotive",
		description: "Mechanical, wash, tire, and auto electrical support.",
		icon: "◌",
		searchHint: "mechanic, car wash, tire, auto electrical",
		categories: [
			"mechanic",
			"car wash",
			"auto electrician",
			"tire service"
		]
	},
	{
		id: "professional-services",
		title: "Professional Services",
		description: "Photography, tutoring, design, and event support.",
		icon: "◎",
		searchHint: "photographer, tutor, designer, event services",
		categories: [
			"photographer",
			"tutor",
			"designer",
			"event service"
		]
	}
];
var providers = [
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
		coverImage: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
		avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
		about: "Fast-response plumbing for urgent repairs, fittings, and same-day home visits.",
		serviceArea: "East Legon, Cantonments, Airport, Madina",
		tags: [
			"Emergency",
			"Verified",
			"Same-day"
		],
		services: [
			{
				name: "Leak inspection",
				description: "Find the source of leaks and get a clear fix plan.",
				duration: "1 hour",
				priceFrom: 150,
				bookingType: "Request Service",
				locationType: "customer location"
			},
			{
				name: "Tap replacement",
				description: "Replace worn taps and fittings with clean finish work.",
				duration: "45 minutes",
				priceFrom: 180,
				bookingType: "Request Service",
				locationType: "customer location"
			},
			{
				name: "Bathroom fitting",
				description: "Full bathroom pipe work and fixture installation.",
				duration: "Half day",
				priceFrom: 500,
				bookingType: "Request Service",
				locationType: "customer location"
			}
		],
		availability: [
			{
				day: "Mon-Fri",
				hours: "8:00 AM - 6:00 PM",
				status: "Open"
			},
			{
				day: "Sat",
				hours: "9:00 AM - 3:00 PM",
				status: "Open"
			},
			{
				day: "Sun",
				hours: "Closed"
			}
		],
		gallery: [{
			id: "kwame-gallery-1",
			url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
			caption: "Bathroom pipe reroute and mixer installation."
		}, {
			id: "kwame-gallery-2",
			url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
			caption: "Leak repair on a busy weekday morning."
		}],
		reviews: [{
			id: "kwame-review-1",
			author: "Akosua",
			rating: 5,
			comment: "Came early, fixed the issue quickly, and explained everything clearly.",
			date: "2026-07-18"
		}, {
			id: "kwame-review-2",
			author: "Samuel",
			rating: 5,
			comment: "Responsive and professional. The pricing was clear before he arrived.",
			date: "2026-07-11"
		}]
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
		coverImage: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1400&q=80",
		avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
		about: "Sharp fades, beard trims, and private appointment slots for clients who want a clean finish.",
		serviceArea: "Tema, Sakumono, Spintex",
		tags: [
			"Book ahead",
			"Verified",
			"Featured"
		],
		services: [
			{
				name: "Haircut",
				description: "Classic cut with a sharp finish.",
				duration: "30 minutes",
				priceFrom: 50,
				bookingType: "Book",
				locationType: "provider location"
			},
			{
				name: "Fade + beard line-up",
				description: "Fade, beard shaping, and styling.",
				duration: "45 minutes",
				priceFrom: 80,
				bookingType: "Book",
				locationType: "provider location"
			},
			{
				name: "Home service",
				description: "Appointment visit at your preferred location.",
				duration: "1 hour",
				priceFrom: 120,
				bookingType: "Either",
				locationType: "either"
			}
		],
		availability: [{
			day: "Mon-Sat",
			hours: "9:00 AM - 8:00 PM",
			status: "Open"
		}, {
			day: "Sun",
			hours: "10:00 AM - 2:00 PM",
			status: "Limited"
		}],
		gallery: [{
			id: "mubarak-gallery-1",
			url: "https://images.unsplash.com/photo-1621607512214-6825df02f0f1?auto=format&fit=crop&w=900&q=80",
			caption: "Fresh taper fade with a clean beard line-up."
		}, {
			id: "mubarak-gallery-2",
			url: "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=80",
			caption: "Private studio waiting area and grooming station."
		}],
		reviews: [{
			id: "mubarak-review-1",
			author: "Nana",
			rating: 5,
			comment: "Professional, punctual, and the cut was exactly what I wanted.",
			date: "2026-07-21"
		}]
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
		coverImage: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1400&q=80",
		avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
		about: "Deep cleaning for apartments, move-outs, and after-event tidy-ups.",
		serviceArea: "Madina, East Legon, Legon, Adenta",
		tags: ["On-demand", "Home care"],
		services: [{
			name: "One-bedroom clean",
			description: "Full tidy-up for small apartments.",
			duration: "2 hours",
			priceFrom: 180,
			bookingType: "Request Service",
			locationType: "customer location"
		}, {
			name: "Move-out clean",
			description: "Deep clean before handover or relocation.",
			duration: "Half day",
			priceFrom: 320,
			bookingType: "Request Service",
			locationType: "customer location"
		}],
		availability: [{
			day: "Mon-Fri",
			hours: "8:30 AM - 5:30 PM",
			status: "Open"
		}, {
			day: "Sat",
			hours: "9:00 AM - 2:00 PM",
			status: "Open"
		}],
		gallery: [{
			id: "ama-gallery-1",
			url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80",
			caption: "Post-renovation cleaning for a 2-bedroom apartment."
		}],
		reviews: [{
			id: "ama-review-1",
			author: "Esi",
			rating: 4,
			comment: "Reliable team and very thorough with the cleanup.",
			date: "2026-07-14"
		}]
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
		coverImage: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1400&q=80",
		avatarUrl: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=400&q=80",
		about: "Mobile diagnostics, roadside fixes, and full garage maintenance for daily drivers.",
		serviceArea: "Spintex, Nungua, Teshie, La",
		tags: [
			"Mobile",
			"Diagnostic",
			"Verified"
		],
		services: [{
			name: "Diagnostic check",
			description: "Quick assessment for warning lights and unusual sounds.",
			duration: "45 minutes",
			priceFrom: 220,
			bookingType: "Request Service",
			locationType: "customer location"
		}, {
			name: "Roadside jump start",
			description: "Battery rescue and start-up support.",
			duration: "30 minutes",
			priceFrom: 120,
			bookingType: "Request Service",
			locationType: "customer location"
		}],
		availability: [{
			day: "Mon-Sat",
			hours: "7:30 AM - 7:00 PM",
			status: "Open"
		}, {
			day: "Sun",
			hours: "On call",
			status: "Limited"
		}],
		gallery: [{
			id: "joel-gallery-1",
			url: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=900&q=80",
			caption: "Front-end brake service and inspection bay."
		}],
		reviews: [{
			id: "joel-review-1",
			author: "Kofi",
			rating: 5,
			comment: "Solved the issue on-site and kept me updated throughout.",
			date: "2026-07-22"
		}]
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
		coverImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80",
		avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
		about: "Portraits, product shoots, and event coverage with polished editing and delivery.",
		serviceArea: "Osu, Airport, Ridge, Cantonments",
		tags: [
			"Studio",
			"Events",
			"Featured"
		],
		services: [{
			name: "Portrait session",
			description: "Guided studio portraits for professionals and families.",
			duration: "1 hour",
			priceFrom: 400,
			bookingType: "Book",
			locationType: "provider location"
		}, {
			name: "Event coverage",
			description: "Half-day coverage for launches, weddings, and gatherings.",
			duration: "4 hours",
			priceFrom: 1500,
			bookingType: "Book",
			locationType: "either"
		}],
		availability: [{
			day: "Tue-Sat",
			hours: "10:00 AM - 6:00 PM",
			status: "Open"
		}, {
			day: "Sun",
			hours: "By request",
			status: "Limited"
		}],
		gallery: [{
			id: "joy-gallery-1",
			url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
			caption: "Corporate headshots with neutral studio lighting."
		}, {
			id: "joy-gallery-2",
			url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
			caption: "Outdoor lifestyle portrait session."
		}],
		reviews: [{
			id: "joy-review-1",
			author: "Mina",
			rating: 5,
			comment: "Beautiful light, quick delivery, and excellent direction on set.",
			date: "2026-07-10"
		}]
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
		coverImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
		avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
		about: "One-on-one tutoring for exam prep, math, and science support with simple lesson plans.",
		serviceArea: "Legon, Madina, Adenta, East Legon",
		tags: [
			"Exam prep",
			"Online",
			"Highly rated"
		],
		services: [{
			name: "Math tutoring",
			description: "Private support with homework and exam revision.",
			duration: "1 hour",
			priceFrom: 90,
			bookingType: "Book",
			locationType: "either"
		}, {
			name: "Science revision pack",
			description: "Structured revision session with practice questions.",
			duration: "90 minutes",
			priceFrom: 140,
			bookingType: "Book",
			locationType: "either"
		}],
		availability: [{
			day: "Mon-Thu",
			hours: "4:00 PM - 8:30 PM",
			status: "Open"
		}, {
			day: "Sat",
			hours: "9:00 AM - 1:00 PM",
			status: "Open"
		}],
		gallery: [{
			id: "evelyn-gallery-1",
			url: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=80",
			caption: "Focused tutoring session with clear visual aids."
		}],
		reviews: [{
			id: "evelyn-review-1",
			author: "Jeffery",
			rating: 5,
			comment: "Very patient and structured. Helped me improve quickly.",
			date: "2026-07-05"
		}]
	}
];
function normalize(value) {
	return value.toLowerCase().trim();
}
function getMarketplaceCategories() {
	return categoryGroups.map((group) => ({
		...group,
		providerCount: providers.filter((provider) => provider.categoryGroup === group.id).length
	}));
}
function getMarketplaceProviders() {
	return [...providers];
}
function getMarketplaceProviderById(id) {
	return providers.find((provider) => provider.id === id) ?? null;
}
function getFeaturedProviders() {
	return providers.filter((provider) => provider.featured || provider.verified).slice(0, 4);
}
function searchMarketplaceProviders(filters) {
	const query = normalize(filters.query ?? "");
	const location = normalize(filters.location ?? "");
	const categoryGroup = filters.categoryGroup ?? "all";
	const category = normalize(filters.category ?? "");
	const serviceMode = filters.serviceMode ?? "all";
	const filtered = providers.filter((provider) => {
		const haystack = normalize([
			provider.name,
			provider.businessName,
			provider.category,
			provider.categoryGroup,
			provider.location,
			provider.about,
			provider.tags.join(" ")
		].join(" "));
		const matchesQuery = !query || haystack.includes(query);
		const matchesCategoryGroup = categoryGroup === "all" || provider.categoryGroup === categoryGroup;
		const matchesCategory = !category || normalize(provider.category).includes(category);
		const matchesLocation = !location || normalize(provider.location).includes(location) || normalize(provider.serviceArea).includes(location);
		const matchesMode = serviceMode === "all" || provider.serviceMode === serviceMode || provider.serviceMode === "both";
		const matchesVerified = !filters.verifiedOnly || provider.verified;
		const matchesAvailability = !filters.availableOnly || provider.availableToday;
		const matchesFeatured = !filters.featuredOnly || provider.featured;
		return matchesQuery && matchesCategoryGroup && matchesCategory && matchesLocation && matchesMode && matchesVerified && matchesAvailability && matchesFeatured;
	});
	const sort = filters.sort ?? "recommended";
	return filtered.sort((left, right) => {
		switch (sort) {
			case "highest-rated": return right.ratingAverage - left.ratingAverage || right.ratingCount - left.ratingCount;
			case "most-reviewed": return right.ratingCount - left.ratingCount;
			case "closest": return left.distanceKm - right.distanceKm;
			case "lowest-price": return left.startingPrice - right.startingPrice;
			case "highest-price": return right.startingPrice - left.startingPrice;
			default: return Number(right.featured) - Number(left.featured) || Number(right.verified) - Number(left.verified) || right.ratingAverage - left.ratingAverage;
		}
	});
}
//#endregion
//#region app/api/catalog.ts
var getCategories = getMarketplaceCategories;
var getWorkerById = getMarketplaceProviderById;
var getFeaturedProvidersList = getFeaturedProviders;
var searchProviders = searchMarketplaceProviders;
//#endregion
//#region app/components/common/Badge.tsx
var toneClasses = {
	default: "border-slate-200 bg-white text-slate-700",
	success: "border-[#2A9D8F]/20 bg-[#2A9D8F]/10 text-[#2A9D8F]",
	warning: "border-[#FFB703]/20 bg-[#FFB703]/15 text-[#9A6700]",
	muted: "border-slate-200 bg-[var(--color-surface-muted)] text-slate-600",
	danger: "border-[#E63946]/20 bg-[#E63946]/10 text-[#B42334]"
};
function Badge({ children, tone = "default", className = "" }) {
	return /* @__PURE__ */ jsx("span", {
		className: `inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] ${toneClasses[tone]} ${className}`.trim(),
		children
	});
}
//#endregion
//#region app/components/common/Card.tsx
function Card({ children, className = "" }) {
	return /* @__PURE__ */ jsx("div", {
		className: `rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_16px_40px_rgba(31,41,55,0.06)] ${className}`.trim(),
		children
	});
}
//#endregion
//#region app/welcome/welcome.tsx
var heroImages = [
	"/cleaner.jpg",
	"/cleaner-2.jpg",
	"/cleaner-3.jpg",
	"/plumber.jpg",
	"/landing-constriction.jpg"
];
function Welcome() {
	const [activeImage, setActiveImage] = useState(0);
	useEffect(() => {
		const timer = window.setInterval(() => {
			setActiveImage((current) => (current + 1) % heroImages.length);
		}, 3200);
		return () => window.clearInterval(timer);
	}, []);
	return /* @__PURE__ */ jsx("main", {
		className: "min-h-[calc(100vh-8rem)] py-4 sm:py-8",
		children: /* @__PURE__ */ jsxs("section", {
			className: "grid gap-8 overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/80 p-6 shadow-soft backdrop-blur sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col justify-center",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "inline-flex w-fit items-center rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/10 px-3 py-1 text-sm font-semibold text-[var(--color-primary)]",
						children: "Trusted local help, booked in minutes"
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl",
						children: "Find the right pro for the job, without the hassle."
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-xl text-lg leading-8 text-slate-600",
						children: "Browse verified cleaners, plumbers, and handymen, compare availability, and book from your phone in a few taps."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsx("a", {
							href: "/signup",
							className: "rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-primary)]/90",
							children: "Get started"
						}), /* @__PURE__ */ jsx("a", {
							href: "/browse",
							className: "rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
							children: "Browse services"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 flex flex-wrap gap-3 text-sm text-slate-600",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "rounded-full bg-slate-100 px-3 py-2",
								children: "Same-day booking"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "rounded-full bg-slate-100 px-3 py-2",
								children: "Verified professionals"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "rounded-full bg-slate-100 px-3 py-2",
								children: "Secure payments"
							})
						]
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-4",
				children: [/* @__PURE__ */ jsx("div", {
					className: "hero-float relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 p-2 shadow-soft",
					children: /* @__PURE__ */ jsxs("div", {
						className: "relative h-[320px] overflow-hidden rounded-[1.25rem] sm:h-[400px]",
						children: [
							heroImages.map((image, index) => /* @__PURE__ */ jsx("img", {
								src: image,
								alt: `Featured service ${index + 1}`,
								className: `absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out ${index === activeImage ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-[1.03] opacity-0"}`
							}, image)),
							/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" }),
							/* @__PURE__ */ jsxs("div", {
								className: "absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5",
								children: [/* @__PURE__ */ jsx("div", {
									className: "rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-primary)]",
									children: "Live availability"
								}), /* @__PURE__ */ jsxs("div", {
									className: "rounded-full border border-white/50 bg-slate-950/25 px-3 py-1 text-xs font-medium text-white backdrop-blur",
									children: [
										activeImage + 1,
										"/",
										heroImages.length,
										" featured"
									]
								})]
							})
						]
					})
				}), /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-5 gap-2",
					children: heroImages.map((image, index) => /* @__PURE__ */ jsx("button", {
						type: "button",
						"aria-label": `Show service ${index + 1}`,
						onClick: () => setActiveImage(index),
						className: `overflow-hidden rounded-xl border transition ${index === activeImage ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20" : "border-slate-200"}`,
						children: /* @__PURE__ */ jsx("img", {
							src: image,
							alt: "",
							className: "h-16 w-full object-cover"
						})
					}, image))
				})]
			})]
		})
	});
}
//#endregion
//#region app/routes/home.tsx
var home_exports = /* @__PURE__ */ __exportAll({ default: () => home_default });
function buildDestination(pathname, category) {
	const params = new URLSearchParams();
	if (category) params.set("category", category);
	return params.size ? `${pathname}?${params.toString()}` : pathname;
}
var home_default = UNSAFE_withComponentProps(function Home() {
	const { user } = useAuthContext();
	const workers = getFeaturedProvidersList();
	const categories = getCategories().slice(0, 6);
	const nearbyRef = useRef(null);
	const featuredRef = useRef(null);
	const [favorites, setFavorites] = useState({});
	const getServiceHref = user ? buildDestination("/search") : buildDestination("/signup", void 0);
	const offerServiceHref = user ? "/onboarding/worker" : "/signup?role=worker&next=%2Fonboarding%2Fworker";
	const nearbyWorkers = [...workers].sort((left, right) => left.distanceKm - right.distanceKm).slice(0, 5);
	const featuredWorkers = [...workers].filter((worker) => worker.featured || worker.verified).slice(0, 5);
	const scrollRow = (ref, direction) => {
		if (!ref.current) return;
		ref.current.scrollBy({
			left: direction === "left" ? -320 : 320,
			behavior: "smooth"
		});
	};
	const toggleFavorite = (id) => {
		setFavorites((current) => ({
			...current,
			[id]: !current[id]
		}));
	};
	const renderProfileCard = (worker, isFeatured) => {
		const isFavorite = Boolean(favorites[worker.id]);
		return /* @__PURE__ */ jsxs("article", {
			className: "min-w-[240px] flex-[0_0_240px] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)] sm:min-w-[260px] sm:flex-[0_0_260px] lg:min-w-[220px] lg:flex-[0_0_calc(25%-0.75rem)] xl:min-w-[220px] xl:flex-[0_0_calc(20%-0.8rem)]",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "relative aspect-[4/3] overflow-hidden p-3",
				children: [
					/* @__PURE__ */ jsx("img", {
						src: worker.coverImage ?? worker.avatarUrl,
						alt: worker.name,
						className: "h-full w-full rounded-[1.1rem] object-cover"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "absolute left-5 top-5 rounded-full border border-white/70 bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-slate-700 backdrop-blur",
						children: isFeatured ? worker.featured ? "Top pro" : "Featured" : `${worker.distanceKm.toFixed(1)} km away`
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => toggleFavorite(worker.id),
						className: "absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/85 text-slate-700 shadow-sm transition hover:scale-105",
						"aria-label": `Favorite ${worker.name}`,
						children: /* @__PURE__ */ jsx("span", {
							className: `text-lg transition ${isFavorite ? "text-rose-500" : "text-slate-600"}`,
							children: "♥"
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "absolute bottom-5 left-5 rounded-full bg-slate-900/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white",
						children: worker.verified ? "Verified" : "Trusted"
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "space-y-3 px-4 pb-4 pt-3",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ jsx("h3", {
								className: "truncate text-base font-semibold text-slate-900",
								children: worker.name
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-slate-500",
								children: worker.category
							})]
						}), isFeatured ? /* @__PURE__ */ jsx("span", {
							className: "rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700",
							children: "Top rated"
						}) : null]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-sm leading-6 text-slate-600",
						children: worker.about
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between text-sm text-slate-600",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "font-semibold text-slate-900",
							children: [
								"GH₵",
								worker.startingPrice,
								"/hr"
							]
						}), /* @__PURE__ */ jsx("span", { children: worker.serviceMode === "on-demand" ? "On demand" : "By appointment" })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-1 text-sm font-medium text-slate-700",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-amber-500",
							children: "★"
						}), /* @__PURE__ */ jsxs("span", { children: [
							worker.ratingAverage.toFixed(worker.ratingAverage % 1 === 0 ? 0 : 2),
							" (",
							worker.ratingCount,
							"+)"
						] })]
					}),
					/* @__PURE__ */ jsx(Link, {
						to: `/worker/${worker.id}`,
						className: "inline-flex w-full items-center justify-center rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#11584f]",
						children: "View profile"
					})
				]
			})]
		}, worker.id);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ jsx(Welcome, {}),
			/* @__PURE__ */ jsxs("section", {
				className: "space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,0.04)] sm:p-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "space-y-5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx(Badge, {
								tone: "muted",
								children: "Nearby professionals"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "mt-3 text-2xl font-semibold text-slate-900",
								children: "Based on your location"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-slate-600",
								children: "Quick picks from trusted local experts nearby."
							})
						] }), /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => scrollRow(nearbyRef, "left"),
								className: "rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
								children: /* @__PURE__ */ jsx("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "h-5 w-5",
									"aria-hidden": "true",
									children: /* @__PURE__ */ jsx("path", {
										d: "M15 18l-6-6 6-6",
										strokeLinecap: "round",
										strokeLinejoin: "round"
									})
								})
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => scrollRow(nearbyRef, "right"),
								className: "rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
								children: /* @__PURE__ */ jsx("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "h-5 w-5",
									"aria-hidden": "true",
									children: /* @__PURE__ */ jsx("path", {
										d: "M9 6l6 6-6 6",
										strokeLinecap: "round",
										strokeLinejoin: "round"
									})
								})
							})]
						})]
					}), /* @__PURE__ */ jsx("div", {
						ref: nearbyRef,
						className: "flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
						children: nearbyWorkers.map((worker) => renderProfileCard(worker, false))
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "space-y-5 border-t border-slate-200 pt-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Badge, {
							tone: "muted",
							children: "Featured professionals"
						}), /* @__PURE__ */ jsx("h2", {
							className: "mt-3 text-2xl font-semibold text-slate-900",
							children: "Top-rated service providers with verified reviews"
						})] }), /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => scrollRow(featuredRef, "left"),
								className: "rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
								children: /* @__PURE__ */ jsx("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "h-5 w-5",
									"aria-hidden": "true",
									children: /* @__PURE__ */ jsx("path", {
										d: "M15 18l-6-6 6-6",
										strokeLinecap: "round",
										strokeLinejoin: "round"
									})
								})
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => scrollRow(featuredRef, "right"),
								className: "rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
								children: /* @__PURE__ */ jsx("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									className: "h-5 w-5",
									"aria-hidden": "true",
									children: /* @__PURE__ */ jsx("path", {
										d: "M9 6l6 6-6 6",
										strokeLinecap: "round",
										strokeLinejoin: "round"
									})
								})
							})]
						})]
					}), /* @__PURE__ */ jsx("div", {
						ref: featuredRef,
						className: "flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
						children: featuredWorkers.map((worker) => renderProfileCard(worker, true))
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Categories"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-3 text-2xl font-semibold text-slate-900",
						children: "What do you need help with?"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-1 text-sm text-slate-600",
						children: "Pick a category and jump into a shortlist of nearby professionals."
					})
				] }), /* @__PURE__ */ jsx(Link, {
					to: buildDestination("/search"),
					className: "text-sm font-semibold text-[var(--color-primary)]",
					children: "View all"
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
				children: categories.map((category, index) => {
					const professionals = category.providerCount;
					const rating = (4.5 + index % 4 * .1).toFixed(1);
					return /* @__PURE__ */ jsx(Link, {
						to: user ? buildDestination("/search", category.id) : `/signup?next=${encodeURIComponent(buildDestination("/search", category.id))}`,
						className: "block",
						children: /* @__PURE__ */ jsxs(Card, {
							className: "transition duration-200 hover:-translate-y-1 hover:border-[var(--color-primary)]/30",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-start justify-between gap-4",
								children: [/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsx("div", {
										className: "grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-surface-muted)] text-lg font-semibold text-[var(--color-primary)]",
										children: category.icon
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-4 text-lg font-semibold text-slate-900",
										children: category.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-1 text-sm text-slate-500",
										children: category.description
									})
								] }), /* @__PURE__ */ jsxs(Badge, {
									tone: "muted",
									children: [rating, "★"]
								})]
							}), /* @__PURE__ */ jsxs("p", {
								className: "mt-4 text-sm text-slate-600",
								children: [professionals, " professionals nearby"]
							})]
						})
					}, category.id);
				})
			})] }),
			/* @__PURE__ */ jsxs("section", {
				id: "about",
				className: "grid gap-4 lg:grid-cols-[0.95fr_1.05fr]",
				children: [/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(Badge, {
					tone: "muted",
					children: "How it works"
				}), /* @__PURE__ */ jsxs("div", {
					className: "mt-4 space-y-4",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [/* @__PURE__ */ jsx("p", {
								className: "text-sm font-semibold text-slate-900",
								children: "1. Tell us what you need"
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-slate-600",
								children: "Search by service, location, or the kind of help you need right now."
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [/* @__PURE__ */ jsx("p", {
								className: "text-sm font-semibold text-slate-900",
								children: "2. Find someone you trust"
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-slate-600",
								children: "Compare profiles, reviews, availability, and real work before you book."
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [/* @__PURE__ */ jsx("p", {
								className: "text-sm font-semibold text-slate-900",
								children: "3. Book and get it done"
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-slate-600",
								children: "Confirm the job, chat with the pro, and keep everything in one place."
							})]
						})
					]
				})] }), /* @__PURE__ */ jsxs(Card, { children: [
					/* @__PURE__ */ jsx(Badge, {
						tone: "success",
						children: "Why people use LocalFix"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-4 text-2xl font-semibold text-slate-900",
						children: "Good work starts with people you can actually trust"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-4 grid gap-3 sm:grid-cols-3",
						children: [
							{
								label: "Bookings completed",
								value: "12.4k"
							},
							{
								label: "Verified pros",
								value: "3.2k"
							},
							{
								label: "Average response",
								value: "11 min"
							}
						].map((stat) => /* @__PURE__ */ jsxs("div", {
							className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [/* @__PURE__ */ jsx("p", {
								className: "text-xs uppercase tracking-[0.2em] text-slate-500",
								children: stat.label
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-2 text-xl font-semibold text-slate-900",
								children: stat.value
							})]
						}, stat.label))
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-4 rounded-[1.25rem] border border-slate-200 bg-white p-4",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-sm leading-6 text-slate-700",
							children: "\"I found a plumber within minutes, checked their posts, and booked without calling three different numbers.\""
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-3 text-sm font-semibold text-slate-900",
							children: "Ama, Accra"
						})]
					})
				] })]
			}),
			/* @__PURE__ */ jsxs("section", {
				id: "support",
				className: "rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,0.04)] sm:p-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-end justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Ready to book?"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 text-2xl font-semibold text-slate-900",
						children: "Jump into a shortlist of professionals"
					})] }), /* @__PURE__ */ jsx(Link, {
						to: buildDestination("/search"),
						className: "text-sm font-semibold text-[var(--color-primary)]",
						children: "Browse professionals"
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "mt-5 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ jsx(Link, {
						to: getServiceHref,
						className: "rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#11584f]",
						children: "Find a pro"
					}), /* @__PURE__ */ jsx(Link, {
						to: offerServiceHref,
						className: "rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
						children: "Offer your services"
					})]
				})]
			}),
			/* @__PURE__ */ jsx("footer", {
				className: "rounded-[2rem] bg-[var(--color-dark)] px-6 py-8 text-white shadow-soft",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx(BrandMark, {
							size: "sm",
							className: "ring-1 ring-white/15"
						}), /* @__PURE__ */ jsx("p", {
							className: "font-display text-2xl font-semibold",
							children: "ServLink"
						})]
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2 max-w-2xl text-sm text-slate-300",
						children: "Finding a trusted artisan should feel simple, warm, and immediate."
					})] }), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-3 text-sm text-slate-200",
						children: [
							/* @__PURE__ */ jsx(Link, {
								to: "/search",
								className: "rounded-full border border-white/15 px-4 py-2 hover:bg-white/10",
								children: "Search"
							}),
							/* @__PURE__ */ jsx(Link, {
								to: "/signup",
								className: "rounded-full border border-white/15 px-4 py-2 hover:bg-white/10",
								children: "Sign up"
							}),
							/* @__PURE__ */ jsx(Link, {
								to: "/login",
								className: "rounded-full border border-white/15 px-4 py-2 hover:bg-white/10",
								children: "Login"
							})
						]
					})]
				})
			})
		]
	});
});
//#endregion
//#region app/components/common/Button.tsx
var variantClasses = {
	primary: "bg-[var(--color-primary)] text-white shadow-[0_10px_24px_rgba(19,111,99,0.16)] hover:translate-y-[-1px] hover:bg-[#11584f]",
	secondary: "border border-slate-200 bg-white text-[var(--color-dark)] hover:border-[var(--color-primary)]/30 hover:bg-[var(--color-surface-muted)]",
	ghost: "text-slate-700 hover:bg-[var(--color-surface-muted)]"
};
function Button({ children, className = "", variant = "primary", fullWidth = false, type = "button", ...props }) {
	return /* @__PURE__ */ jsx("button", {
		type,
		className: `inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]/60 active:scale-[0.98] ${variantClasses[variant]} ${fullWidth ? "w-full" : ""} ${className}`.trim(),
		...props,
		children
	});
}
//#endregion
//#region app/components/common/Input.tsx
function Input({ label, hint, id, className = "", ...props }) {
	const inputId = id ?? props.name;
	return /* @__PURE__ */ jsxs("label", {
		className: "flex flex-col gap-2 text-sm text-slate-700",
		htmlFor: inputId,
		children: [
			label && /* @__PURE__ */ jsx("span", {
				className: "font-medium text-slate-700",
				children: label
			}),
			/* @__PURE__ */ jsx("input", {
				id: inputId,
				className: `rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-[var(--color-primary)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 ${className}`.trim(),
				...props
			}),
			hint && /* @__PURE__ */ jsx("span", {
				className: "text-xs text-slate-500",
				children: hint
			})
		]
	});
}
//#endregion
//#region app/routes/signup.tsx
var signup_exports = /* @__PURE__ */ __exportAll({ default: () => signup_default });
var signup_default = UNSAFE_withComponentProps(function Signup() {
	const navigate = useNavigate();
	const { signup, ready, user } = useAuthContext();
	const [role, setRole] = useState("customer");
	const [searchParams] = useSearchParams();
	const nextPath = searchParams.get("next") ?? (role === "worker" ? "/onboarding/worker" : "/search");
	const initialRole = searchParams.get("role");
	useEffect(() => {
		if (initialRole === "worker") setRole("worker");
	}, [initialRole]);
	useEffect(() => {
		if (ready && user) navigate(nextPath, { replace: true });
	}, [
		navigate,
		nextPath,
		ready,
		user
	]);
	return /* @__PURE__ */ jsxs("section", {
		className: "mx-auto grid w-full max-w-2xl gap-6",
		children: [/* @__PURE__ */ jsxs(Card, { children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm uppercase tracking-[0.3em] text-[var(--color-primary)]",
				children: "Get started"
			}),
			/* @__PURE__ */ jsx("h1", {
				className: "mt-3 text-3xl font-semibold text-slate-900",
				children: "Create your ServLink account"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-6 grid gap-4",
				children: [
					/* @__PURE__ */ jsx(Input, {
						label: "Full name",
						name: "name",
						placeholder: "Ama Boateng"
					}),
					/* @__PURE__ */ jsx(Input, {
						label: "Email",
						name: "email",
						type: "email",
						placeholder: "ama@example.com"
					}),
					/* @__PURE__ */ jsx(Input, {
						label: "Phone",
						name: "phone",
						placeholder: "+233244000111"
					}),
					/* @__PURE__ */ jsx(Input, {
						label: "Password",
						name: "password",
						type: "password",
						placeholder: "Choose a password"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setRole("customer"),
							className: `rounded-2xl border p-4 text-left ${role === "customer" ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5" : "border-slate-200 bg-white"}`,
							children: [/* @__PURE__ */ jsx("p", {
								className: "font-semibold text-slate-900",
								children: "I need a service"
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-slate-600",
								children: "Browse and book local professionals."
							})]
						}), /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setRole("worker"),
							className: `rounded-2xl border p-4 text-left ${role === "worker" ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5" : "border-slate-200 bg-white"}`,
							children: [/* @__PURE__ */ jsx("p", {
								className: "font-semibold text-slate-900",
								children: "I offer a service"
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-slate-600",
								children: "Build a profile and receive requests."
							})]
						})]
					}),
					/* @__PURE__ */ jsx(Button, {
						fullWidth: true,
						onClick: async () => {
							const name = document.querySelector("[name=\"name\"]")?.value ?? "";
							const email = document.querySelector("[name=\"email\"]")?.value ?? "";
							const phone = document.querySelector("[name=\"phone\"]")?.value ?? "";
							const password = document.querySelector("[name=\"password\"]")?.value ?? "";
							await signup({
								name,
								email,
								phone,
								password,
								role
							});
							navigate(nextPath);
						},
						children: "Create account"
					})
				]
			})
		] }), /* @__PURE__ */ jsxs("p", {
			className: "text-center text-sm text-slate-600",
			children: ["Already have an account? ", /* @__PURE__ */ jsx(Link, {
				to: "/login",
				className: "font-semibold text-[var(--color-primary)]",
				children: "Log in"
			})]
		})]
	});
});
//#endregion
//#region app/routes/login.tsx
var login_exports = /* @__PURE__ */ __exportAll({ default: () => login_default });
var login_default = UNSAFE_withComponentProps(function Login() {
	const navigate = useNavigate();
	const { login, resetUserPassword, ready, user } = useAuthContext();
	const [message, setMessage] = useState(null);
	const [searchParams] = useSearchParams();
	const nextPath = searchParams.get("next") ?? "/search";
	useEffect(() => {
		if (ready && user) navigate(nextPath, { replace: true });
	}, [
		navigate,
		nextPath,
		ready,
		user
	]);
	return /* @__PURE__ */ jsxs("section", {
		className: "mx-auto grid w-full max-w-2xl gap-6",
		children: [/* @__PURE__ */ jsxs(Card, { children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm uppercase tracking-[0.3em] text-[var(--color-primary)]",
				children: "Welcome back"
			}),
			/* @__PURE__ */ jsx("h1", {
				className: "mt-3 text-3xl font-semibold text-slate-900",
				children: "Log in to ServLink"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-6 grid gap-4",
				children: [
					/* @__PURE__ */ jsx(Input, {
						label: "Email",
						name: "email",
						type: "email",
						placeholder: "ama@example.com"
					}),
					/* @__PURE__ */ jsx(Input, {
						label: "Password",
						name: "password",
						type: "password",
						placeholder: "password123"
					}),
					message && /* @__PURE__ */ jsx("p", {
						className: "text-sm text-amber-700",
						children: message
					}),
					/* @__PURE__ */ jsx(Button, {
						onClick: async () => {
							const email = document.querySelector("[name=\"email\"]")?.value ?? "";
							const password = document.querySelector("[name=\"password\"]")?.value ?? "";
							await login(email, password);
							navigate(nextPath);
						},
						fullWidth: true,
						children: "Log in"
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: async () => {
							const email = document.querySelector("[name=\"email\"]")?.value ?? "";
							await resetUserPassword(email);
							setMessage(`Reset instructions prepared for ${email || "your email"}.`);
						},
						className: "text-sm font-semibold text-[var(--color-primary)]",
						children: "Forgot password?"
					})
				]
			})
		] }), /* @__PURE__ */ jsxs("p", {
			className: "text-center text-sm text-slate-600",
			children: ["No account yet? ", /* @__PURE__ */ jsx(Link, {
				to: "/signup",
				className: "font-semibold text-[var(--color-primary)]",
				children: "Create one"
			})]
		})]
	});
});
//#endregion
//#region app/components/ProtectedRoute.tsx
function ProtectedRoute({ children, roles }) {
	const { ready, user } = useAuthContext();
	if (!ready) return /* @__PURE__ */ jsx("div", {
		className: "rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200",
		children: "Loading your session..."
	});
	if (!user) return /* @__PURE__ */ jsx(Navigate, {
		to: "/login",
		replace: true
	});
	if (roles && !roles.some((role) => user.roles.includes(role))) return /* @__PURE__ */ jsx(Navigate, {
		to: "/profile",
		replace: true
	});
	return children;
}
//#endregion
//#region app/components/common/TextArea.tsx
function TextArea({ label, hint, id, className = "", ...props }) {
	const textAreaId = id ?? props.name;
	return /* @__PURE__ */ jsxs("label", {
		className: "flex flex-col gap-2 text-sm text-slate-700",
		htmlFor: textAreaId,
		children: [
			label && /* @__PURE__ */ jsx("span", {
				className: "font-medium text-slate-700",
				children: label
			}),
			/* @__PURE__ */ jsx("textarea", {
				id: textAreaId,
				className: `min-h-32 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-[var(--color-primary)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 ${className}`.trim(),
				...props
			}),
			hint && /* @__PURE__ */ jsx("span", {
				className: "text-xs text-slate-500",
				children: hint
			})
		]
	});
}
//#endregion
//#region app/routes/onboarding.worker.tsx
var onboarding_worker_exports = /* @__PURE__ */ __exportAll({ default: () => onboarding_worker_default });
var onboarding_worker_default = UNSAFE_withComponentProps(function WorkerOnboardingRoute() {
	return /* @__PURE__ */ jsx(ProtectedRoute, {
		roles: ["worker"],
		children: /* @__PURE__ */ jsx(WorkerOnboardingPage, {})
	});
});
function WorkerOnboardingPage() {
	const { user, workerProfile, updateProfile, updateAccount } = useAuthContext();
	const navigate = useNavigate();
	return /* @__PURE__ */ jsxs("section", {
		className: "grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
		children: [/* @__PURE__ */ jsxs(Card, { children: [
			/* @__PURE__ */ jsx(Badge, {
				tone: "muted",
				children: "Provider setup"
			}),
			/* @__PURE__ */ jsx("h1", {
				className: "mt-4 text-3xl font-semibold text-slate-900",
				children: "Set up your provider profile"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 max-w-2xl text-sm leading-6 text-slate-600",
				children: "Complete the basics now so your listing can be refined later with media, verification documents, and pricing updates."
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-6 grid gap-4",
				children: [
					/* @__PURE__ */ jsx(Input, {
						label: "Display name",
						defaultValue: user?.name ?? "",
						name: "name"
					}),
					/* @__PURE__ */ jsx(Input, {
						label: "Town / service area",
						defaultValue: workerProfile?.serviceArea.town ?? "Accra",
						name: "town"
					}),
					/* @__PURE__ */ jsx(Input, {
						label: "Service radius in km",
						type: "number",
						defaultValue: workerProfile?.serviceArea.radiusKm ?? 10,
						name: "radiusKm"
					}),
					/* @__PURE__ */ jsx(Input, {
						label: "Main category",
						defaultValue: workerProfile?.category ?? "plumbing",
						name: "category"
					}),
					/* @__PURE__ */ jsx(TextArea, {
						label: "Bio",
						defaultValue: workerProfile?.bio ?? "",
						name: "bio",
						hint: "Short, trust-building summary that appears on your public profile."
					}),
					/* @__PURE__ */ jsx(Button, {
						onClick: async () => {
							await updateAccount({ name: document.querySelector("[name=\"name\"]")?.value ?? user?.name ?? "" });
							await updateProfile({
								category: document.querySelector("[name=\"category\"]")?.value ?? "plumbing",
								bio: document.querySelector("[name=\"bio\"]")?.value ?? "",
								serviceArea: {
									town: document.querySelector("[name=\"town\"]")?.value ?? "Accra",
									radiusKm: Number(document.querySelector("[name=\"radiusKm\"]")?.value ?? 10)
								}
							});
							navigate("/dashboard");
						},
						children: "Save profile"
					})
				]
			})
		] }), /* @__PURE__ */ jsxs(Card, {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ jsx(Badge, {
					tone: "warning",
					children: "Verified later"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "text-xl font-semibold text-slate-900",
					children: "What happens next"
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-3 text-sm text-slate-600",
					children: [
						/* @__PURE__ */ jsx("p", { children: "1. Profile edits persist in local storage." }),
						/* @__PURE__ */ jsx("p", { children: "2. Your account can be surfaced in the provider dashboard immediately." }),
						/* @__PURE__ */ jsx("p", { children: "3. The verification and document upload flow can be added without changing the profile contract." })
					]
				})
			]
		})]
	});
}
//#endregion
//#region app/api/favorites.ts
var STORAGE_KEY = "servlink.favoriteProviders";
function isBrowser() {
	return typeof window !== "undefined";
}
function readFavoriteIds() {
	if (!isBrowser()) return [];
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch {
		return [];
	}
}
function writeFavoriteIds(ids) {
	if (!isBrowser()) return;
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}
function isFavoriteProvider(providerId) {
	return readFavoriteIds().includes(providerId);
}
function toggleFavoriteProvider(providerId) {
	const current = readFavoriteIds();
	const next = current.includes(providerId) ? current.filter((id) => id !== providerId) : [providerId, ...current];
	writeFavoriteIds(next);
	return next;
}
function getFavoriteProviders() {
	const ids = new Set(readFavoriteIds());
	return getMarketplaceProviders().filter((provider) => ids.has(provider.id));
}
//#endregion
//#region app/utils/format.ts
function formatCurrency(value) {
	return new Intl.NumberFormat("en-GH", {
		style: "currency",
		currency: "GHS",
		maximumFractionDigits: 0
	}).format(value);
}
function formatDateTime(value) {
	return new Intl.DateTimeFormat("en-GH", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(new Date(value));
}
function formatStatusLabel(value) {
	return value.replaceAll("_", " ");
}
//#endregion
//#region app/components/worker/WorkerCard.tsx
function WorkerCard({ worker }) {
	const [favorite, setFavorite] = useState(false);
	useEffect(() => {
		setFavorite(isFavoriteProvider(worker.id));
	}, [worker.id]);
	const handleFavorite = (event) => {
		event.preventDefault();
		event.stopPropagation();
		setFavorite(toggleFavoriteProvider(worker.id).includes(worker.id));
	};
	return /* @__PURE__ */ jsxs(Link, {
		to: `/worker/${worker.id}`,
		className: "group block overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "relative aspect-[4/3] overflow-hidden p-3",
			children: [
				/* @__PURE__ */ jsx("img", {
					src: worker.coverImage ?? worker.avatarUrl,
					alt: worker.name,
					className: "h-full w-full rounded-[1.15rem] object-cover"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "absolute left-4 top-4 rounded-full border border-white/70 bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-slate-700 backdrop-blur",
					children: worker.verified ? "Verified" : "Trusted"
				}),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: handleFavorite,
					"aria-pressed": favorite,
					"aria-label": favorite ? "Remove from favorites" : "Save to favorites",
					className: `absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border transition ${favorite ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-white/70 bg-white/85 text-slate-700 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"}`,
					children: /* @__PURE__ */ jsx("span", {
						className: "text-lg",
						children: favorite ? "♥" : "♡"
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "absolute inset-x-4 bottom-4 flex items-center justify-between rounded-full bg-slate-900/85 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur",
					children: [/* @__PURE__ */ jsx("span", { children: worker.featured ? "Featured" : "Available" }), /* @__PURE__ */ jsx("span", {
						className: "text-[10px] font-medium normal-case tracking-[0.06em] text-slate-200",
						children: "View profile"
					})]
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "space-y-3 px-4 pb-4 pt-3",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "truncate text-base font-semibold text-slate-900",
							children: worker.name
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-slate-500",
							children: worker.category
						})]
					}), worker.verified ? /* @__PURE__ */ jsx(Badge, {
						tone: "success",
						children: "Verified"
					}) : null]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-1 text-sm font-medium text-slate-700",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-amber-500",
						children: "★"
					}), /* @__PURE__ */ jsxs("span", { children: [
						worker.ratingAverage.toFixed(worker.ratingAverage % 1 === 0 ? 0 : 2),
						" · ",
						worker.ratingCount,
						"+ reviews"
					] })]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "flex items-center gap-2 text-sm text-slate-600",
					children: /* @__PURE__ */ jsxs("span", { children: ["📍 ", worker.location] })
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap gap-2",
					children: [worker.availableToday ? /* @__PURE__ */ jsx(Badge, {
						tone: "success",
						children: "Available today"
					}) : /* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Usually available"
					}), /* @__PURE__ */ jsxs(Badge, {
						tone: "muted",
						children: [worker.distanceKm.toFixed(1), "km away"]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between border-t border-slate-100 pt-2 text-sm",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-slate-500",
						children: "Starting from"
					}), /* @__PURE__ */ jsx("span", {
						className: "font-semibold text-slate-900",
						children: formatCurrency(worker.startingPrice)
					})]
				})
			]
		})]
	});
}
//#endregion
//#region app/routes/browse.tsx
var browse_exports = /* @__PURE__ */ __exportAll({ default: () => browse_default });
var browse_default = UNSAFE_withComponentProps(function Browse() {
	const [searchParams] = useSearchParams();
	const [query, setQuery] = useState(searchParams.get("query") ?? "");
	const [location, setLocation] = useState(searchParams.get("location") ?? "");
	const [categoryGroup, setCategoryGroup] = useState(searchParams.get("category") ?? "all");
	const [serviceMode, setServiceMode] = useState(searchParams.get("mode") ?? "all");
	const [sort, setSort] = useState("recommended");
	const [verifiedOnly, setVerifiedOnly] = useState(false);
	const [availableOnly, setAvailableOnly] = useState(false);
	const workers = useMemo(() => {
		return searchProviders({
			query,
			location,
			categoryGroup,
			serviceMode,
			verifiedOnly,
			availableOnly,
			sort
		});
	}, [
		availableOnly,
		categoryGroup,
		location,
		query,
		serviceMode,
		sort,
		verifiedOnly
	]);
	const categories = getCategories();
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsxs(Card, {
			className: "space-y-4",
			children: [/* @__PURE__ */ jsx("div", {
				className: "flex flex-wrap items-center gap-3",
				children: /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
					children: "Filters"
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setCategoryGroup("all"),
						className: `rounded-full border px-4 py-2 text-sm font-medium transition ${categoryGroup === "all" ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-slate-200 bg-white text-slate-700 hover:border-[var(--color-primary)]/40"}`,
						children: "All services"
					}),
					categories.map((item) => /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setCategoryGroup(item.id),
						className: `rounded-full border px-4 py-2 text-sm font-medium transition ${categoryGroup === item.id ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-slate-200 bg-white text-slate-700 hover:border-[var(--color-primary)]/40"}`,
						children: item.title
					}, item.id)),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-4 md:grid-cols-2 xl:grid-cols-4",
						children: [
							/* @__PURE__ */ jsx(Input, {
								label: "Service",
								value: query,
								onChange: (event) => setQuery(event.target.value),
								placeholder: "Barber, plumber, cleaner..."
							}),
							/* @__PURE__ */ jsx(Input, {
								label: "Location",
								value: location,
								onChange: (event) => setLocation(event.target.value),
								placeholder: "Accra, Tema, Kumasi"
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "flex flex-col gap-2 text-sm text-slate-700",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-medium text-slate-700",
									children: "Category"
								}), /* @__PURE__ */ jsxs("select", {
									className: "rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-[var(--color-primary)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20",
									value: categoryGroup,
									onChange: (event) => setCategoryGroup(event.target.value),
									children: [/* @__PURE__ */ jsx("option", {
										value: "all",
										children: "All categories"
									}), categories.map((item) => /* @__PURE__ */ jsx("option", {
										value: item.id,
										children: item.title
									}, item.id))]
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "flex flex-col gap-2 text-sm text-slate-700",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-medium text-slate-700",
									children: "Sort"
								}), /* @__PURE__ */ jsxs("select", {
									className: "rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 focus:border-[var(--color-primary)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20",
									value: sort,
									onChange: (event) => setSort(event.target.value),
									children: [
										/* @__PURE__ */ jsx("option", {
											value: "recommended",
											children: "Recommended"
										}),
										/* @__PURE__ */ jsx("option", {
											value: "highest-rated",
											children: "Highest rated"
										}),
										/* @__PURE__ */ jsx("option", {
											value: "most-reviewed",
											children: "Most reviewed"
										}),
										/* @__PURE__ */ jsx("option", {
											value: "closest",
											children: "Closest"
										}),
										/* @__PURE__ */ jsx("option", {
											value: "lowest-price",
											children: "Lowest price"
										}),
										/* @__PURE__ */ jsx("option", {
											value: "highest-price",
											children: "Highest price"
										})
									]
								})]
							})
						]
					})
				]
			})]
		}), workers.length > 0 ? /* @__PURE__ */ jsx("div", {
			className: "grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
			children: workers.map((worker) => /* @__PURE__ */ jsx(WorkerCard, { worker }, worker.id))
		}) : /* @__PURE__ */ jsxs(Card, {
			className: "space-y-3 text-center",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "text-2xl font-semibold text-slate-900",
				children: "Hmm, nobody nearby yet."
			}), /* @__PURE__ */ jsx("p", {
				className: "text-sm text-slate-600",
				children: "Try expanding the search area, switching category, or browsing all providers to find someone nearby."
			})]
		})]
	});
});
//#endregion
//#region app/routes/favorites.tsx
var favorites_exports = /* @__PURE__ */ __exportAll({ default: () => favorites_default });
var favorites_default = UNSAFE_withComponentProps(function FavoritesRoute() {
	const favorites = getFavoriteProviders();
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsxs(Card, {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ jsx(Badge, {
					tone: "muted",
					children: "Favorites"
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "text-3xl font-semibold text-slate-900",
					children: "Saved professionals"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-slate-600",
					children: "Keep trusted providers in one place and jump straight back to booking when you need them."
				})
			]
		}), favorites.length > 0 ? /* @__PURE__ */ jsx("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: favorites.map((provider) => /* @__PURE__ */ jsx(WorkerCard, { worker: provider }, provider.id))
		}) : /* @__PURE__ */ jsxs(Card, {
			className: "space-y-3 text-center",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "text-2xl font-semibold text-slate-900",
					children: "No saved professionals yet."
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-slate-600",
					children: "Tap the heart icon on a provider card to add them here."
				}),
				/* @__PURE__ */ jsx(Link, {
					to: "/search",
					className: "inline-flex justify-center rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white",
					children: "Discover providers"
				})
			]
		})]
	});
});
//#endregion
//#region app/routes/admin.tsx
var admin_exports = /* @__PURE__ */ __exportAll({ default: () => admin_default });
var admin_default = UNSAFE_withComponentProps(function AdminRoute() {
	const providers = getMarketplaceProviders();
	const bookings = getBookingsForCurrentUser("all");
	const stats = [
		{
			label: "Total providers",
			value: String(providers.length)
		},
		{
			label: "Verified providers",
			value: String(providers.filter((provider) => provider.verified).length)
		},
		{
			label: "Total bookings",
			value: String(bookings.length)
		},
		{
			label: "Pending requests",
			value: String(bookings.filter((booking) => booking.status === "requested").length)
		}
	];
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs(Card, {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Admin"
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-3xl font-semibold text-slate-900",
						children: "Platform administration"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-sm text-slate-600",
						children: "Review platform activity, verify providers, and keep the marketplace healthy."
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "grid gap-4 md:grid-cols-4",
				children: stats.map((stat) => /* @__PURE__ */ jsxs(Card, {
					className: "space-y-2",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs uppercase tracking-[0.18em] text-slate-500",
						children: stat.label
					}), /* @__PURE__ */ jsx("p", {
						className: "text-2xl font-semibold text-slate-900",
						children: stat.value
					})]
				}, stat.label))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ jsxs(Card, {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Verification queue"
					}), /* @__PURE__ */ jsx("div", {
						className: "space-y-3",
						children: providers.map((provider) => /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between gap-3 rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
								className: "font-semibold text-slate-900",
								children: provider.businessName
							}), /* @__PURE__ */ jsxs("p", {
								className: "text-sm text-slate-600",
								children: [
									provider.category,
									" · ",
									provider.location
								]
							})] }), /* @__PURE__ */ jsx(Badge, {
								tone: provider.verified ? "success" : "warning",
								children: provider.verified ? "Verified" : "Pending"
							})]
						}, provider.id))
					})]
				}), /* @__PURE__ */ jsxs(Card, {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Moderation"
					}), /* @__PURE__ */ jsx("p", {
						className: "text-sm text-slate-600",
						children: "This page is the first pass of the admin surface and can be extended with provider suspension, content review, and category management."
					})]
				})]
			})
		]
	});
});
//#endregion
//#region app/routes/worker.$workerId.tsx
var worker_$workerId_exports = /* @__PURE__ */ __exportAll({ default: () => worker_$workerId_default });
var worker_$workerId_default = UNSAFE_withComponentProps(function WorkerProfileRoute() {
	const { workerId } = useParams();
	const worker = workerId ? getWorkerById(workerId) : null;
	if (!worker) return /* @__PURE__ */ jsxs(Card, { children: [
		/* @__PURE__ */ jsx("h1", {
			className: "text-2xl font-semibold text-slate-900",
			children: "Professional not found"
		}),
		/* @__PURE__ */ jsx("p", {
			className: "mt-2 text-sm text-slate-600",
			children: "The provider profile you requested does not exist yet."
		}),
		/* @__PURE__ */ jsx(Link, {
			to: "/search",
			className: "mt-4 inline-flex rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white",
			children: "Back to search"
		})
	] });
	const primaryService = worker.services[0];
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsxs(Card, {
			className: "overflow-hidden p-0",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "relative min-h-[280px] bg-slate-100",
				children: [/* @__PURE__ */ jsx("img", {
					src: worker.coverImage,
					alt: worker.businessName,
					className: "h-64 w-full object-cover md:h-72"
				}), /* @__PURE__ */ jsxs("div", {
					className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ jsx(Badge, {
									tone: "success",
									children: worker.verified ? "Verified" : "Pending verification"
								}),
								worker.featured && /* @__PURE__ */ jsx(Badge, {
									tone: "muted",
									children: "Featured"
								}),
								/* @__PURE__ */ jsx(Badge, {
									tone: "muted",
									children: worker.serviceMode
								})
							]
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "mt-3 text-3xl font-semibold",
							children: worker.businessName
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-1 text-sm text-white/80",
							children: [
								worker.name,
								" · ",
								worker.location
							]
						})
					]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 border-t border-slate-200 p-6 md:grid-cols-[auto_1fr] md:items-center",
				children: [/* @__PURE__ */ jsx("img", {
					src: worker.avatarUrl,
					alt: worker.name,
					className: "h-20 w-20 rounded-3xl object-cover ring-4 ring-white"
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("p", {
							className: "text-sm uppercase tracking-[0.2em] text-slate-500",
							children: "Provider profile"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "text-2xl font-semibold text-slate-900",
							children: worker.name
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-slate-600",
							children: worker.about
						})
					] }), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ jsxs(Badge, {
								tone: "muted",
								children: [worker.ratingAverage.toFixed(1), " rating"]
							}),
							/* @__PURE__ */ jsxs(Badge, {
								tone: "muted",
								children: [worker.ratingCount, " reviews"]
							}),
							/* @__PURE__ */ jsxs(Badge, {
								tone: "muted",
								children: [worker.responseTime, " response"]
							}),
							/* @__PURE__ */ jsxs(Badge, {
								tone: "muted",
								children: [worker.yearsExperience, " years"]
							})
						]
					})]
				})]
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Services"
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-4 grid gap-4 md:grid-cols-2",
						children: worker.services.map((service) => /* @__PURE__ */ jsxs("article", {
							className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
									className: "text-base font-semibold text-slate-900",
									children: service.name
								}), /* @__PURE__ */ jsx("p", {
									className: "mt-2 text-sm text-slate-600",
									children: service.description
								})] }), /* @__PURE__ */ jsx(Badge, {
									tone: "success",
									children: service.bookingType
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "mt-4 flex items-center justify-between text-sm text-slate-600",
								children: [/* @__PURE__ */ jsx("span", { children: service.duration }), /* @__PURE__ */ jsxs("span", {
									className: "font-semibold text-slate-900",
									children: ["From ", formatCurrency(service.priceFrom)]
								})]
							})]
						}, service.name))
					})] }),
					/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Availability"
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-4 grid gap-3 sm:grid-cols-3",
						children: worker.availability.map((slot) => /* @__PURE__ */ jsxs("div", {
							className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "text-sm font-semibold text-slate-900",
									children: slot.day
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-sm text-slate-600",
									children: slot.hours
								}),
								slot.status && /* @__PURE__ */ jsx("p", {
									className: "mt-2 text-xs uppercase tracking-[0.18em] text-slate-500",
									children: slot.status
								})
							]
						}, `${slot.day}-${slot.hours}`))
					})] }),
					/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Gallery"
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-4 grid gap-4 sm:grid-cols-2",
						children: worker.gallery.map((item) => /* @__PURE__ */ jsxs("article", {
							className: "overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white",
							children: [/* @__PURE__ */ jsx("img", {
								src: item.url,
								alt: item.caption,
								className: "h-48 w-full object-cover"
							}), /* @__PURE__ */ jsx("p", {
								className: "p-4 text-sm text-slate-600",
								children: item.caption
							})]
						}, item.id))
					})] }),
					/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Reviews"
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-4 space-y-3",
						children: worker.reviews.map((review) => /* @__PURE__ */ jsxs("article", {
							className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ jsx("p", {
										className: "font-semibold text-slate-900",
										children: review.author
									}), /* @__PURE__ */ jsxs(Badge, {
										tone: "success",
										children: [review.rating, " stars"]
									})]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 text-sm text-slate-600",
									children: review.comment
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 text-xs uppercase tracking-[0.18em] text-slate-500",
									children: review.date
								})
							]
						}, review.id))
					})] })
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ jsxs(Card, {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ jsx(Badge, {
							tone: worker.availableToday ? "success" : "warning",
							children: worker.availableToday ? "Available today" : "Not available today"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "text-xl font-semibold text-slate-900",
							children: "Book or request this provider"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-sm leading-6 text-slate-600",
							children: worker.serviceMode === "appointment" ? "Choose a service and pick an appointment slot." : worker.serviceMode === "on-demand" ? "Describe the job and share your location for a service request." : "This provider supports both appointment booking and on-demand requests."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-3",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
								children: [/* @__PURE__ */ jsx("p", {
									className: "text-xs uppercase tracking-[0.18em] text-slate-500",
									children: "Starting price"
								}), /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-lg font-semibold text-slate-900",
									children: formatCurrency(worker.startingPrice)
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
								children: [/* @__PURE__ */ jsx("p", {
									className: "text-xs uppercase tracking-[0.18em] text-slate-500",
									children: "Service area"
								}), /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-sm text-slate-600",
									children: worker.serviceArea
								})]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-3",
							children: [/* @__PURE__ */ jsx(Button, {
								fullWidth: true,
								children: /* @__PURE__ */ jsx(Link, {
									to: `/booking/new/${worker.id}`,
									children: worker.serviceMode === "on-demand" ? "Request service" : "Book now"
								})
							}), /* @__PURE__ */ jsx(Link, {
								to: `/search?category=${worker.categoryGroup}`,
								className: "inline-flex justify-center rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700",
								children: "Find similar providers"
							})]
						})
					]
				}), /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(Badge, {
					tone: "muted",
					children: "Services snapshot"
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-4 space-y-3",
					children: primaryService && /* @__PURE__ */ jsxs("div", {
						className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-sm font-semibold text-slate-900",
								children: primaryService.name
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-1 text-sm text-slate-600",
								children: [
									primaryService.duration,
									" · ",
									formatCurrency(primaryService.priceFrom)
								]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm text-slate-600",
								children: primaryService.description
							})
						]
					})
				})] })]
			})]
		})]
	});
});
//#endregion
//#region app/routes/request.tsx
var request_exports = /* @__PURE__ */ __exportAll({ default: () => request_default });
var request_default = UNSAFE_withComponentProps(function RequestRoute() {
	return /* @__PURE__ */ jsx(ProtectedRoute, { children: /* @__PURE__ */ jsx(RequestPage, {}) });
});
function RequestPage() {
	const { workerId } = useParams();
	const navigate = useNavigate();
	const worker = workerId ? getWorkerById(workerId) : null;
	const [serviceName, setServiceName] = useState(worker?.services[0]?.name ?? "");
	const [requestedDate, setRequestedDate] = useState("");
	const [requestedTime, setRequestedTime] = useState("");
	const [customerName, setCustomerName] = useState("");
	const [contactNumber, setContactNumber] = useState("");
	const [location, setLocation] = useState(worker?.serviceArea ?? "");
	const [notes, setNotes] = useState("");
	const [photoUrl, setPhotoUrl] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const selectedService = useMemo(() => worker?.services.find((service) => service.name === serviceName) ?? worker?.services[0], [serviceName, worker]);
	if (!worker) return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx("h1", {
		className: "text-3xl font-semibold text-slate-900",
		children: "Provider not found"
	}), /* @__PURE__ */ jsx("p", {
		className: "mt-2 text-sm text-slate-600",
		children: "We could not load the provider for this booking request."
	})] });
	const title = worker.serviceMode === "on-demand" ? "Request service" : "Book appointment";
	return /* @__PURE__ */ jsxs("section", {
		className: "grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
		children: [/* @__PURE__ */ jsxs(Card, {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ jsx(Badge, {
							tone: "muted",
							children: "Step 1"
						}),
						/* @__PURE__ */ jsx(Badge, {
							tone: "muted",
							children: "Step 2"
						}),
						/* @__PURE__ */ jsx(Badge, {
							tone: "muted",
							children: "Step 3"
						}),
						/* @__PURE__ */ jsx(Badge, {
							tone: "muted",
							children: "Step 4"
						}),
						/* @__PURE__ */ jsx(Badge, {
							tone: "muted",
							children: "Step 5"
						}),
						/* @__PURE__ */ jsx(Badge, {
							tone: "muted",
							children: "Step 6"
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx(Badge, {
						tone: worker.serviceMode === "on-demand" ? "warning" : "success",
						children: worker.serviceMode
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "mt-3 text-3xl font-semibold text-slate-900",
						children: title
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm text-slate-600",
						children: "Choose a service, share your details, and confirm the request in a few steps."
					})
				] }),
				/* @__PURE__ */ jsx("div", {
					className: "grid gap-3 md:grid-cols-2",
					children: worker.services.map((service) => /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => setServiceName(service.name),
						className: `rounded-[1.25rem] border p-4 text-left transition ${serviceName === service.name ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5" : "border-slate-200 bg-white hover:border-[var(--color-primary)]/30"}`,
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-sm font-semibold text-slate-900",
								children: service.name
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-1 text-sm text-slate-600",
								children: [
									service.duration,
									" · ",
									formatCurrency(service.priceFrom)
								]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-xs uppercase tracking-[0.18em] text-slate-500",
								children: service.bookingType
							})
						]
					}, service.name))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4 md:grid-cols-2",
					children: [
						/* @__PURE__ */ jsx(Input, {
							label: "Preferred date",
							type: "date",
							value: requestedDate,
							onChange: (event) => setRequestedDate(event.target.value)
						}),
						/* @__PURE__ */ jsx(Input, {
							label: "Preferred time",
							type: "time",
							value: requestedTime,
							onChange: (event) => setRequestedTime(event.target.value)
						}),
						/* @__PURE__ */ jsx(Input, {
							label: "Your name",
							value: customerName,
							onChange: (event) => setCustomerName(event.target.value),
							placeholder: "Ama Boateng"
						}),
						/* @__PURE__ */ jsx(Input, {
							label: "Phone number",
							value: contactNumber,
							onChange: (event) => setContactNumber(event.target.value),
							placeholder: "+233 24 400 0111"
						})
					]
				}),
				/* @__PURE__ */ jsx(Input, {
					label: "Service location",
					value: location,
					onChange: (event) => setLocation(event.target.value),
					placeholder: worker.locationType === "provider location" ? worker.location : "Your address or area"
				}),
				/* @__PURE__ */ jsx(TextArea, {
					label: worker.serviceMode === "on-demand" ? "Describe the issue" : "Booking notes",
					value: notes,
					onChange: (event) => setNotes(event.target.value),
					placeholder: worker.serviceMode === "on-demand" ? "What is wrong, what needs fixing, and what is urgent?" : "Any preferences, allergies, or timing notes?"
				}),
				/* @__PURE__ */ jsx(Input, {
					label: "Photo URL (optional)",
					value: photoUrl,
					onChange: (event) => setPhotoUrl(event.target.value),
					placeholder: "https://..."
				}),
				/* @__PURE__ */ jsx(Button, {
					fullWidth: true,
					disabled: isSubmitting,
					onClick: async () => {
						if (!selectedService || !requestedDate || !requestedTime) return;
						setIsSubmitting(true);
						try {
							const booking = await createBooking({
								workerId: worker.id,
								category: worker.category,
								serviceName: selectedService.name,
								serviceMode: worker.serviceMode === "both" ? "appointment" : worker.serviceMode,
								description: `${notes || selectedService.description} ${contactNumber ? `Contact: ${contactNumber}.` : ""}`.trim(),
								location,
								requestedTime: `${requestedDate} at ${requestedTime}`,
								attachmentUrls: photoUrl ? [photoUrl] : []
							});
							navigate(`/bookings/${booking.id}`);
						} finally {
							setIsSubmitting(false);
						}
					},
					children: worker.serviceMode === "on-demand" ? "Request Service" : "Confirm Booking"
				})
			]
		}), /* @__PURE__ */ jsxs(Card, {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ jsx(Badge, {
					tone: worker.availableToday ? "success" : "warning",
					children: worker.availableToday ? "Available today" : "Next available later"
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-start gap-4",
					children: [/* @__PURE__ */ jsx("img", {
						src: worker.avatarUrl,
						alt: worker.name,
						className: "h-16 w-16 rounded-2xl object-cover"
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
						className: "text-xl font-semibold text-slate-900",
						children: worker.businessName
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 text-sm text-slate-600",
						children: worker.location
					})] })]
				}),
				selectedService && /* @__PURE__ */ jsxs("div", {
					className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "text-xs uppercase tracking-[0.18em] text-slate-500",
							children: "Selected service"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-1 text-base font-semibold text-slate-900",
							children: selectedService.name
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm text-slate-600",
							children: selectedService.description
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-3 text-sm text-slate-600",
							children: [
								selectedService.duration,
								" · ",
								formatCurrency(selectedService.priceFrom)
							]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-3 text-sm text-slate-600",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "rounded-[1.25rem] border border-slate-200 bg-white p-4",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs uppercase tracking-[0.18em] text-slate-500",
							children: "Booking policy"
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-2",
							children: "Providers can confirm, reschedule, or reject requests. Double booking is blocked once a slot is confirmed."
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "rounded-[1.25rem] border border-slate-200 bg-white p-4",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs uppercase tracking-[0.18em] text-slate-500",
							children: "Estimated price"
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-2 text-lg font-semibold text-slate-900",
							children: selectedService ? formatCurrency(selectedService.priceFrom) : "-"
						})]
					})]
				})
			]
		})]
	});
}
//#endregion
//#region app/routes/my-bookings.tsx
var my_bookings_exports = /* @__PURE__ */ __exportAll({ default: () => my_bookings_default });
var my_bookings_default = UNSAFE_withComponentProps(function MyBookings() {
	const bookings = getBookingsForCurrentUser("customer");
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsxs(Card, {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ jsx(Badge, {
					tone: "muted",
					children: "Bookings"
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "text-3xl font-semibold text-slate-900",
					children: "My bookings"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-slate-600",
					children: "Track upcoming jobs, review booking status, and jump back into chat when needed."
				})
			]
		}), bookings.length > 0 ? /* @__PURE__ */ jsx("div", {
			className: "grid gap-4",
			children: bookings.map((booking) => {
				const provider = getWorkerById(booking.workerId);
				return /* @__PURE__ */ jsxs(Card, {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
								className: "text-sm uppercase tracking-[0.18em] text-slate-500",
								children: formatStatusLabel(booking.status)
							}), /* @__PURE__ */ jsx("h2", {
								className: "mt-1 text-xl font-semibold text-slate-900",
								children: booking.serviceName ?? booking.category
							})] }), /* @__PURE__ */ jsx(Badge, {
								tone: booking.status === "confirmed" ? "success" : "warning",
								children: booking.status
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-3 md:grid-cols-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
									children: [/* @__PURE__ */ jsx("p", {
										className: "text-xs uppercase tracking-[0.18em] text-slate-500",
										children: "Provider"
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-sm font-semibold text-slate-900",
										children: provider?.businessName ?? "Unknown provider"
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
									children: [/* @__PURE__ */ jsx("p", {
										className: "text-xs uppercase tracking-[0.18em] text-slate-500",
										children: "Schedule"
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-sm font-semibold text-slate-900",
										children: booking.requestedTime
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
									children: [/* @__PURE__ */ jsx("p", {
										className: "text-xs uppercase tracking-[0.18em] text-slate-500",
										children: "Created"
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-sm font-semibold text-slate-900",
										children: formatDateTime(booking.createdAt)
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
									children: [/* @__PURE__ */ jsx("p", {
										className: "text-xs uppercase tracking-[0.18em] text-slate-500",
										children: "Mode"
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-sm font-semibold text-slate-900",
										children: booking.serviceMode ?? "appointment"
									})]
								})
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-sm leading-6 text-slate-600",
							children: booking.description
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-3",
							children: [
								/* @__PURE__ */ jsx(Link, {
									to: `/bookings/${booking.id}`,
									children: /* @__PURE__ */ jsx(Button, { children: "View" })
								}),
								/* @__PURE__ */ jsx(Button, {
									variant: "secondary",
									children: "Reschedule"
								}),
								/* @__PURE__ */ jsx(Button, {
									variant: "secondary",
									children: "Cancel"
								}),
								/* @__PURE__ */ jsx(Link, {
									to: `/chat/${booking.id}`,
									className: "inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700",
									children: "Message provider"
								})
							]
						})
					]
				}, booking.id);
			})
		}) : /* @__PURE__ */ jsxs(Card, {
			className: "space-y-3 text-center",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "text-2xl font-semibold text-slate-900",
					children: "No bookings yet."
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-slate-600",
					children: "Search a provider and make your first booking to see it here."
				}),
				/* @__PURE__ */ jsx(Link, {
					to: "/search",
					className: "inline-flex justify-center rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white",
					children: "Find a professional"
				})
			]
		})]
	});
});
//#endregion
//#region app/components/BookingStatusGate.tsx
function BookingStatusGate({ status, children, fallback }) {
	if (status === "requested") return fallback ?? /* @__PURE__ */ jsxs("div", {
		className: "rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300",
		children: [/* @__PURE__ */ jsx(Badge, {
			tone: "warning",
			children: "Locked"
		}), /* @__PURE__ */ jsx("p", {
			className: "mt-3",
			children: "Contact actions unlock once the worker confirms the booking."
		})]
	});
	return /* @__PURE__ */ jsx(Fragment, { children });
}
//#endregion
//#region app/utils/buildWhatsAppLink.ts
function buildWhatsAppLink(phone, message) {
	const normalized = phone.replace(/[^\d+]/g, "");
	return `https://wa.me/${normalized.startsWith("+") ? normalized.slice(1) : normalized.startsWith("0") ? `233${normalized.slice(1)}` : normalized.startsWith("233") ? normalized : `233${normalized}`}?text=${encodeURIComponent(message)}`;
}
//#endregion
//#region app/routes/booking.$id.tsx
var booking_$id_exports = /* @__PURE__ */ __exportAll({ default: () => booking_$id_default });
var booking_$id_default = UNSAFE_withComponentProps(function BookingDetailRoute() {
	const { id } = useParams();
	const booking = id ? getBookingById(id) : null;
	if (!booking) return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx("h1", {
		className: "text-3xl font-semibold text-slate-900",
		children: "Booking not found"
	}), /* @__PURE__ */ jsx("p", {
		className: "mt-2 text-sm text-slate-600",
		children: "That booking does not exist yet in this local mock store."
	})] });
	const worker = getWorkerById(booking.workerId);
	const currentUser = getCurrentUser();
	const whatsappUrl = worker ? buildWhatsAppLink(worker.phone, `Hi ${worker.name}, I have a ServLink booking update for ${booking.description}.`) : "#";
	return /* @__PURE__ */ jsxs("section", {
		className: "grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
		children: [/* @__PURE__ */ jsxs(Card, {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Booking details"
					}), /* @__PURE__ */ jsx(Badge, {
						tone: booking.status === "confirmed" ? "success" : "warning",
						children: formatStatusLabel(booking.status)
					})]
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "text-3xl font-semibold text-slate-900",
					children: booking.serviceName ?? booking.category
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm leading-6 text-slate-600",
					children: booking.description
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs uppercase tracking-[0.2em] text-slate-500",
							children: "Requested time"
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-slate-900",
							children: booking.requestedTime
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs uppercase tracking-[0.2em] text-slate-500",
							children: "Created"
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-slate-900",
							children: formatDateTime(booking.createdAt)
						})]
					})]
				}),
				booking.location && /* @__PURE__ */ jsxs("div", {
					className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs uppercase tracking-[0.2em] text-slate-500",
						children: "Location"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 text-sm text-slate-900",
						children: booking.location
					})]
				}),
				/* @__PURE__ */ jsx(BookingStatusGate, {
					status: booking.status,
					fallback: /* @__PURE__ */ jsxs(Card, {
						className: "border-amber-400/20 bg-amber-50 p-4",
						children: [/* @__PURE__ */ jsx(Badge, {
							tone: "warning",
							children: "Contacts locked"
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-3 text-sm text-amber-900",
							children: "WhatsApp and call reveal stay hidden until the provider confirms this request."
						})]
					}),
					children: /* @__PURE__ */ jsxs("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsx("a", {
							href: whatsappUrl,
							target: "_blank",
							rel: "noreferrer",
							className: "rounded-full bg-[var(--color-primary)] px-4 py-3 text-center text-sm font-semibold text-white",
							children: "Chat on WhatsApp"
						}), /* @__PURE__ */ jsx("a", {
							href: `tel:${worker?.phone ?? ""}`,
							className: "rounded-full border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700",
							children: "Reveal phone number"
						})]
					})
				})
			]
		}), /* @__PURE__ */ jsxs(Card, {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ jsx(Badge, {
					tone: "muted",
					children: "Worker"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "text-xl font-semibold text-slate-900",
					children: worker?.name ?? "Unknown provider"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-slate-600",
					children: worker?.location ?? "Unknown location"
				}),
				currentUser && /* @__PURE__ */ jsx(Link, {
					to: `/chat/${booking.id}`,
					className: "inline-flex rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white",
					children: "Open booking chat"
				})
			]
		})]
	});
});
//#endregion
//#region app/routes/chats.tsx
var chats_exports = /* @__PURE__ */ __exportAll({ default: () => chats_default });
var chats_default = UNSAFE_withComponentProps(function Chat() {
	const { bookingId } = useParams();
	const booking = bookingId ? getBookingById(bookingId) : null;
	const [message, setMessage] = useState("");
	const messages = useMemo(() => bookingId ? getMessagesForBooking(bookingId) : [], [bookingId]);
	if (!booking) return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx("h1", {
		className: "text-3xl font-semibold text-slate-900",
		children: "Conversation not found"
	}), /* @__PURE__ */ jsx("p", {
		className: "mt-2 text-sm text-slate-600",
		children: "We could not load the booking conversation."
	})] });
	return /* @__PURE__ */ jsxs("section", {
		className: "grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
		children: [/* @__PURE__ */ jsxs(Card, {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Messages"
					}), /* @__PURE__ */ jsx(Badge, {
						tone: booking.status === "confirmed" ? "success" : "warning",
						children: booking.status
					})]
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "text-3xl font-semibold text-slate-900",
					children: "Booking chat"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-slate-600",
					children: "Keep booking context and provider communication in one place."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "space-y-3",
					children: messages.length > 0 ? messages.map((item) => /* @__PURE__ */ jsxs("article", {
						className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-sm font-semibold text-slate-900",
								children: item.senderId === booking.customerId ? "You" : "Provider"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm text-slate-600",
								children: item.text ?? "Attachment shared"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-xs uppercase tracking-[0.18em] text-slate-500",
								children: formatDateTime(item.sentAt)
							})
						]
					}, item.id)) : /* @__PURE__ */ jsx("p", {
						className: "text-sm text-slate-600",
						children: "No messages yet. Send the first update."
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ jsx(Input, {
						label: "New message",
						value: message,
						onChange: (event) => setMessage(event.target.value),
						placeholder: "Ask a question or share an update"
					}), /* @__PURE__ */ jsx(Button, {
						fullWidth: true,
						onClick: async () => {
							if (!bookingId || !message.trim()) return;
							await sendMessage({
								bookingId,
								text: message.trim()
							});
							setMessage("");
						},
						children: "Send message"
					})]
				})
			]
		}), /* @__PURE__ */ jsxs(Card, {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ jsx(Badge, {
					tone: "muted",
					children: "Booking context"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "text-xl font-semibold text-slate-900",
					children: booking.serviceName ?? booking.category
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-slate-600",
					children: booking.description
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs uppercase tracking-[0.18em] text-slate-500",
						children: "Requested time"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 text-sm text-slate-900",
						children: booking.requestedTime
					})]
				})
			]
		})]
	});
});
//#endregion
//#region app/routes/profile.tsx
var profile_exports = /* @__PURE__ */ __exportAll({ default: () => profile_default });
var profile_default = UNSAFE_withComponentProps(function ProfileRoute() {
	return /* @__PURE__ */ jsx(ProtectedRoute, { children: /* @__PURE__ */ jsx(ProfilePage, {}) });
});
function ProfilePage() {
	const { user, workerProfile, updateAccount, enableRole } = useAuthContext();
	const bookings = getBookingsForCurrentUser("customer");
	const favorites = getFavoriteProviders();
	const upcoming = bookings.slice(0, 3);
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs(Card, {
				className: "space-y-4",
				children: [/* @__PURE__ */ jsx(Badge, {
					tone: "muted",
					children: "Customer dashboard"
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h1", {
						className: "text-3xl font-semibold text-slate-900",
						children: ["Welcome back, ", user?.name ?? "there"]
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2 max-w-2xl text-sm text-slate-600",
						children: "Manage your profile, check upcoming bookings, and keep favorite providers one tap away."
					})] }), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsx(Link, {
							to: "/search",
							className: "inline-flex rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white",
							children: "Find services"
						}), /* @__PURE__ */ jsx(Link, {
							to: "/bookings",
							className: "inline-flex rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700",
							children: "My bookings"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "grid gap-4 md:grid-cols-4",
				children: [
					{
						label: "Upcoming bookings",
						value: String(upcoming.length)
					},
					{
						label: "Favorites",
						value: String(favorites.length)
					},
					{
						label: "Roles",
						value: user?.roles.join(" / ") ?? "-"
					},
					{
						label: "Worker mode",
						value: workerProfile ? "Enabled" : "Off"
					}
				].map((stat) => /* @__PURE__ */ jsxs(Card, {
					className: "space-y-2",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs uppercase tracking-[0.18em] text-slate-500",
						children: stat.label
					}), /* @__PURE__ */ jsx("p", {
						className: "text-2xl font-semibold text-slate-900",
						children: stat.value
					})]
				}, stat.label))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
				children: [/* @__PURE__ */ jsxs(Card, { children: [
					/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Account settings"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-3 text-2xl font-semibold text-slate-900",
						children: "Edit your account"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-6 grid gap-4",
						children: [
							/* @__PURE__ */ jsx(Input, {
								label: "Name",
								name: "profile-name",
								defaultValue: user?.name ?? ""
							}),
							/* @__PURE__ */ jsx(Input, {
								label: "Phone",
								name: "profile-phone",
								defaultValue: user?.phone ?? ""
							}),
							/* @__PURE__ */ jsx(Button, {
								onClick: async () => {
									const name = document.querySelector("[name=\"profile-name\"]")?.value ?? user?.name ?? "";
									const phone = document.querySelector("[name=\"profile-phone\"]")?.value ?? user?.phone ?? "";
									await updateAccount({
										name,
										phone
									});
								},
								children: "Save changes"
							})
						]
					})
				] }), /* @__PURE__ */ jsxs(Card, {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ jsx(Badge, {
							tone: workerProfile ? "success" : "warning",
							children: workerProfile ? "Worker mode available" : "Customer only"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "text-xl font-semibold text-slate-900",
							children: "Account status"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-sm leading-6 text-slate-600",
							children: workerProfile ? `You already have a worker profile in ${workerProfile.serviceArea.town}.` : "If you start offering services, you can enable worker mode later and complete your provider setup."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-3",
							children: [/* @__PURE__ */ jsx(Link, {
								to: "/bookings",
								className: "rounded-full bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white",
								children: "View bookings"
							}), !workerProfile && /* @__PURE__ */ jsx(Button, {
								variant: "secondary",
								onClick: () => enableRole("worker"),
								children: "Add worker role"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ jsxs(Card, {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Upcoming bookings"
					}), upcoming.length > 0 ? /* @__PURE__ */ jsx("div", {
						className: "space-y-3",
						children: upcoming.map((booking) => /* @__PURE__ */ jsxs("div", {
							className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "text-sm font-semibold text-slate-900",
									children: booking.serviceName ?? booking.category
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-sm text-slate-600",
									children: booking.requestedTime
								}),
								/* @__PURE__ */ jsxs("p", {
									className: "mt-1 text-xs uppercase tracking-[0.18em] text-slate-500",
									children: ["Created ", formatDateTime(booking.createdAt)]
								})
							]
						}, booking.id))
					}) : /* @__PURE__ */ jsx("p", {
						className: "text-sm text-slate-600",
						children: "You have no upcoming bookings yet."
					})]
				}), /* @__PURE__ */ jsxs(Card, {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Saved providers"
					}), favorites.length > 0 ? /* @__PURE__ */ jsx("div", {
						className: "space-y-3",
						children: favorites.map((provider) => /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between gap-3 rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
								className: "font-semibold text-slate-900",
								children: provider.businessName
							}), /* @__PURE__ */ jsxs("p", {
								className: "text-sm text-slate-600",
								children: [
									provider.category,
									" · ",
									provider.location
								]
							})] }), /* @__PURE__ */ jsx(Link, {
								to: `/worker/${provider.id}`,
								className: "text-sm font-semibold text-[var(--color-primary)]",
								children: "Open"
							})]
						}, provider.id))
					}) : /* @__PURE__ */ jsx("p", {
						className: "text-sm text-slate-600",
						children: "Use the heart icon on provider cards to save people here."
					})]
				})]
			})
		]
	});
}
//#endregion
//#region app/routes/post-job.tsx
var post_job_exports = /* @__PURE__ */ __exportAll({ default: () => post_job_default });
var post_job_default = UNSAFE_withComponentProps(function PostJobRoute() {
	return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx("h1", {
		className: "text-3xl font-semibold text-white",
		children: "Create portfolio post"
	}), /* @__PURE__ */ jsx("p", {
		className: "mt-2 text-sm text-slate-300",
		children: "Portfolio posting will be enabled once the booking/contact loop is complete."
	})] });
});
//#endregion
//#region app/routes/notifications.tsx
var notifications_exports = /* @__PURE__ */ __exportAll({ default: () => notifications_default });
var notifications_default = UNSAFE_withComponentProps(function NotificationsRoute() {
	const { notifications, unreadCount, markRead } = useNotifications();
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsxs(Card, {
			className: "space-y-3",
			children: [/* @__PURE__ */ jsx("h1", {
				className: "text-3xl font-semibold text-slate-900",
				children: "Notifications"
			}), /* @__PURE__ */ jsxs("p", {
				className: "text-sm text-slate-600",
				children: [unreadCount, " unread updates"]
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "space-y-3",
			children: notifications.map((notification) => /* @__PURE__ */ jsx("button", {
				onClick: () => markRead(notification.id),
				className: `w-full rounded-[1.25rem] border px-4 py-4 text-left transition ${notification.read ? "border-slate-200 bg-white" : "border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5"}`,
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("p", {
							className: "font-medium text-slate-900",
							children: notification.title
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-slate-600",
							children: notification.body
						}),
						notification.href && /* @__PURE__ */ jsx(Link, {
							to: notification.href,
							className: "mt-2 inline-flex text-sm font-semibold text-[var(--color-primary)]",
							children: "Open link"
						})
					] }), /* @__PURE__ */ jsx("span", {
						className: "text-xs text-slate-500",
						children: formatDateTime(notification.createdAt)
					})]
				})
			}, notification.id))
		})]
	});
});
//#endregion
//#region app/routes/provider-dashboard.tsx
var provider_dashboard_exports = /* @__PURE__ */ __exportAll({ default: () => provider_dashboard_default });
var provider_dashboard_default = UNSAFE_withComponentProps(function ProviderDashboardRoute() {
	return /* @__PURE__ */ jsx(ProtectedRoute, {
		roles: ["worker"],
		children: /* @__PURE__ */ jsx(ProviderDashboardPage, {})
	});
});
function ProviderDashboardPage() {
	const { user, workerProfile } = useAuthContext();
	const bookings = getBookingsForCurrentUser("worker");
	const stats = [
		{
			label: "Today's bookings",
			value: String(bookings.filter((booking) => booking.status !== "cancelled").length)
		},
		{
			label: "Upcoming appointments",
			value: String(bookings.filter((booking) => booking.status === "confirmed").length)
		},
		{
			label: "Pending requests",
			value: String(bookings.filter((booking) => booking.status === "requested").length)
		},
		{
			label: "Completed services",
			value: String(bookings.filter((booking) => booking.status === "completed").length)
		}
	];
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs(Card, {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Provider dashboard"
					}),
					/* @__PURE__ */ jsxs("h1", {
						className: "text-3xl font-semibold text-slate-900",
						children: ["Welcome, ", user?.name ?? "provider"]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-sm text-slate-600",
						children: "Monitor your requests, keep your calendar clear, and respond quickly to new bookings."
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "grid gap-4 md:grid-cols-4",
				children: stats.map((stat) => /* @__PURE__ */ jsxs(Card, {
					className: "space-y-2",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs uppercase tracking-[0.18em] text-slate-500",
						children: stat.label
					}), /* @__PURE__ */ jsx("p", {
						className: "text-2xl font-semibold text-slate-900",
						children: stat.value
					})]
				}, stat.label))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-6 lg:grid-cols-[1.05fr_0.95fr]",
				children: [/* @__PURE__ */ jsxs(Card, {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Upcoming work"
					}), /* @__PURE__ */ jsx("div", {
						className: "space-y-3",
						children: bookings.slice(0, 5).map((booking) => /* @__PURE__ */ jsxs("div", {
							className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
										className: "text-sm font-semibold text-slate-900",
										children: booking.serviceName ?? booking.category
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-sm text-slate-600",
										children: booking.requestedTime
									})] }), /* @__PURE__ */ jsx(Badge, {
										tone: booking.status === "confirmed" ? "success" : "warning",
										children: formatStatusLabel(booking.status)
									})]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-3 text-sm text-slate-600",
									children: booking.description
								}),
								/* @__PURE__ */ jsxs("p", {
									className: "mt-2 text-xs uppercase tracking-[0.18em] text-slate-500",
									children: ["Updated ", formatDateTime(booking.updatedAt)]
								})
							]
						}, booking.id))
					})]
				}), /* @__PURE__ */ jsxs(Card, {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsx(Badge, {
						tone: "muted",
						children: "Business profile"
					}), workerProfile ? /* @__PURE__ */ jsxs(Fragment, { children: [
						/* @__PURE__ */ jsx("p", {
							className: "text-xl font-semibold text-slate-900",
							children: workerProfile.category
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-sm text-slate-600",
							children: workerProfile.bio
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
								children: [/* @__PURE__ */ jsx("p", {
									className: "text-xs uppercase tracking-[0.18em] text-slate-500",
									children: "Location"
								}), /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-sm text-slate-900",
									children: workerProfile.serviceArea.town
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "rounded-[1.25rem] border border-slate-200 bg-[var(--color-surface-muted)] p-4",
								children: [/* @__PURE__ */ jsx("p", {
									className: "text-xs uppercase tracking-[0.18em] text-slate-500",
									children: "Radius"
								}), /* @__PURE__ */ jsxs("p", {
									className: "mt-1 text-sm text-slate-900",
									children: [workerProfile.serviceArea.radiusKm, " km"]
								})]
							})]
						})
					] }) : /* @__PURE__ */ jsx("p", {
						className: "text-sm text-slate-600",
						children: "Complete provider onboarding to unlock your business profile."
					})]
				})]
			})
		]
	});
}
//#endregion
//#region \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-Kz8nK8q8.js",
		"imports": ["/assets/jsx-runtime-BnhFyZ6q.js", "/assets/errorBoundaries-DUWmySMM.js"],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": true,
			"module": "/assets/root-DUlN7FuC.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/BrandMark-D1v4TmOb.js",
				"/assets/NotificationContext-DgzMhiU8.js",
				"/assets/useAuth-BJM1ULio.js",
				"/assets/mockStore-DzMnRHwe.js"
			],
			"css": ["/assets/root-DqQpbiTl.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/home": {
			"id": "routes/home",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/home-BhXEmxKj.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/BrandMark-D1v4TmOb.js",
				"/assets/useAuth-BJM1ULio.js",
				"/assets/catalog-BZWWldd_.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/mockStore-DzMnRHwe.js",
				"/assets/marketplace-BEujwD3g.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/signup": {
			"id": "routes/signup",
			"parentId": "root",
			"path": "signup",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/signup-Dv87RemA.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/useAuth-BJM1ULio.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/Button-CsjV1m29.js",
				"/assets/Input-CnjJp85Q.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/mockStore-DzMnRHwe.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/login": {
			"id": "routes/login",
			"parentId": "root",
			"path": "login",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/login-0txPG2Xw.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/useAuth-BJM1ULio.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/Button-CsjV1m29.js",
				"/assets/Input-CnjJp85Q.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/mockStore-DzMnRHwe.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/onboarding.worker": {
			"id": "routes/onboarding.worker",
			"parentId": "root",
			"path": "onboarding/worker",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/onboarding.worker-BbRRz_9x.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/useAuth-BJM1ULio.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/Button-CsjV1m29.js",
				"/assets/Input-CnjJp85Q.js",
				"/assets/ProtectedRoute-DVKRlM8f.js",
				"/assets/TextArea-_omni91O.js",
				"/assets/mockStore-DzMnRHwe.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/browse": {
			"id": "routes/browse",
			"parentId": "root",
			"path": "search",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/browse-ASluKxEo.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/catalog-BZWWldd_.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/Input-CnjJp85Q.js",
				"/assets/WorkerCard-DKCa0NDh.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/marketplace-BEujwD3g.js",
				"/assets/favorites-C3cZtIfX.js",
				"/assets/format-DtYIeSBn.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/favorites": {
			"id": "routes/favorites",
			"parentId": "root",
			"path": "favorites",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/favorites-CNxQbESm.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/favorites-C3cZtIfX.js",
				"/assets/WorkerCard-DKCa0NDh.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/marketplace-BEujwD3g.js",
				"/assets/format-DtYIeSBn.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/admin": {
			"id": "routes/admin",
			"parentId": "root",
			"path": "admin",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/admin-BBVF8CMo.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/mockStore-DzMnRHwe.js",
				"/assets/marketplace-BEujwD3g.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/worker.$workerId": {
			"id": "routes/worker.$workerId",
			"parentId": "root",
			"path": "worker/:workerId",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/worker._workerId-CmGrZ9i7.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/catalog-BZWWldd_.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/Button-CsjV1m29.js",
				"/assets/format-DtYIeSBn.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/marketplace-BEujwD3g.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/request": {
			"id": "routes/request",
			"parentId": "root",
			"path": "booking/new/:workerId",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/request-f-PO8oEA.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/mockStore-DzMnRHwe.js",
				"/assets/catalog-BZWWldd_.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/Button-CsjV1m29.js",
				"/assets/Input-CnjJp85Q.js",
				"/assets/ProtectedRoute-DVKRlM8f.js",
				"/assets/TextArea-_omni91O.js",
				"/assets/format-DtYIeSBn.js",
				"/assets/marketplace-BEujwD3g.js",
				"/assets/useAuth-BJM1ULio.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/my-bookings": {
			"id": "routes/my-bookings",
			"parentId": "root",
			"path": "bookings",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/my-bookings-DrBwyHgI.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/mockStore-DzMnRHwe.js",
				"/assets/catalog-BZWWldd_.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/Button-CsjV1m29.js",
				"/assets/format-DtYIeSBn.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/marketplace-BEujwD3g.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/booking.$id": {
			"id": "routes/booking.$id",
			"parentId": "root",
			"path": "bookings/:id",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/booking._id-kO0Faztg.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/mockStore-DzMnRHwe.js",
				"/assets/catalog-BZWWldd_.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/format-DtYIeSBn.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/marketplace-BEujwD3g.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/chats": {
			"id": "routes/chats",
			"parentId": "root",
			"path": "chat/:bookingId",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/chats-GOgXeoYo.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/mockStore-DzMnRHwe.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/Button-CsjV1m29.js",
				"/assets/Input-CnjJp85Q.js",
				"/assets/format-DtYIeSBn.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/profile": {
			"id": "routes/profile",
			"parentId": "root",
			"path": "profile",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/profile-C6HO1Sd4.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/mockStore-DzMnRHwe.js",
				"/assets/useAuth-BJM1ULio.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/Button-CsjV1m29.js",
				"/assets/Input-CnjJp85Q.js",
				"/assets/ProtectedRoute-DVKRlM8f.js",
				"/assets/favorites-C3cZtIfX.js",
				"/assets/format-DtYIeSBn.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/marketplace-BEujwD3g.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/post-job": {
			"id": "routes/post-job",
			"parentId": "root",
			"path": "profile/posts/new",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/post-job-xm1dw-Ce.js",
			"imports": ["/assets/jsx-runtime-BnhFyZ6q.js", "/assets/Card-DWPm0yY1.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/notifications": {
			"id": "routes/notifications",
			"parentId": "root",
			"path": "notifications",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/notifications-BCjUdX_S.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/lib-DKxloeLh.js",
				"/assets/NotificationContext-DgzMhiU8.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/format-DtYIeSBn.js",
				"/assets/errorBoundaries-DUWmySMM.js",
				"/assets/mockStore-DzMnRHwe.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/provider-dashboard": {
			"id": "routes/provider-dashboard",
			"parentId": "root",
			"path": "dashboard",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/provider-dashboard-LM1J5tHp.js",
			"imports": [
				"/assets/jsx-runtime-BnhFyZ6q.js",
				"/assets/mockStore-DzMnRHwe.js",
				"/assets/useAuth-BJM1ULio.js",
				"/assets/Badge-Cc6HXCee.js",
				"/assets/Card-DWPm0yY1.js",
				"/assets/ProtectedRoute-DVKRlM8f.js",
				"/assets/format-DtYIeSBn.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-5e9882c2.js",
	"version": "5e9882c2",
	"sri": void 0
};
//#endregion
//#region \0virtual:react-router/server-build
var assetsBuildDirectory = "build\\client";
var basename = "/";
var future = { "unstable_optimizeDeps": false };
var ssr = true;
var isSpaMode = false;
var prerender = [];
var routeDiscovery = {
	"mode": "lazy",
	"manifestPath": "/__manifest"
};
var publicPath = "/";
var entry = { module: entry_server_node_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"routes/home": {
		id: "routes/home",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: home_exports
	},
	"routes/signup": {
		id: "routes/signup",
		parentId: "root",
		path: "signup",
		index: void 0,
		caseSensitive: void 0,
		module: signup_exports
	},
	"routes/login": {
		id: "routes/login",
		parentId: "root",
		path: "login",
		index: void 0,
		caseSensitive: void 0,
		module: login_exports
	},
	"routes/onboarding.worker": {
		id: "routes/onboarding.worker",
		parentId: "root",
		path: "onboarding/worker",
		index: void 0,
		caseSensitive: void 0,
		module: onboarding_worker_exports
	},
	"routes/browse": {
		id: "routes/browse",
		parentId: "root",
		path: "search",
		index: void 0,
		caseSensitive: void 0,
		module: browse_exports
	},
	"routes/favorites": {
		id: "routes/favorites",
		parentId: "root",
		path: "favorites",
		index: void 0,
		caseSensitive: void 0,
		module: favorites_exports
	},
	"routes/admin": {
		id: "routes/admin",
		parentId: "root",
		path: "admin",
		index: void 0,
		caseSensitive: void 0,
		module: admin_exports
	},
	"routes/worker.$workerId": {
		id: "routes/worker.$workerId",
		parentId: "root",
		path: "worker/:workerId",
		index: void 0,
		caseSensitive: void 0,
		module: worker_$workerId_exports
	},
	"routes/request": {
		id: "routes/request",
		parentId: "root",
		path: "booking/new/:workerId",
		index: void 0,
		caseSensitive: void 0,
		module: request_exports
	},
	"routes/my-bookings": {
		id: "routes/my-bookings",
		parentId: "root",
		path: "bookings",
		index: void 0,
		caseSensitive: void 0,
		module: my_bookings_exports
	},
	"routes/booking.$id": {
		id: "routes/booking.$id",
		parentId: "root",
		path: "bookings/:id",
		index: void 0,
		caseSensitive: void 0,
		module: booking_$id_exports
	},
	"routes/chats": {
		id: "routes/chats",
		parentId: "root",
		path: "chat/:bookingId",
		index: void 0,
		caseSensitive: void 0,
		module: chats_exports
	},
	"routes/profile": {
		id: "routes/profile",
		parentId: "root",
		path: "profile",
		index: void 0,
		caseSensitive: void 0,
		module: profile_exports
	},
	"routes/post-job": {
		id: "routes/post-job",
		parentId: "root",
		path: "profile/posts/new",
		index: void 0,
		caseSensitive: void 0,
		module: post_job_exports
	},
	"routes/notifications": {
		id: "routes/notifications",
		parentId: "root",
		path: "notifications",
		index: void 0,
		caseSensitive: void 0,
		module: notifications_exports
	},
	"routes/provider-dashboard": {
		id: "routes/provider-dashboard",
		parentId: "root",
		path: "dashboard",
		index: void 0,
		caseSensitive: void 0,
		module: provider_dashboard_exports
	}
};
var allowedActionOrigins = false;
//#endregion
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr };
