import { lazy } from "react";

const HomePage = lazy(() => import("@features/feed/pages/FeedPage.jsx"));
const LoginPage = lazy(() => import("@features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("@/features/auth/pages/SignupPage"));
const ForgotPasswordPage = lazy(
  () => import("@features/auth/pages/ForgotPasswordPage")
);

export const publicRoutes = [
  { path: "/login", element: LoginPage, withLayout: false },
  { path: "/sign-in", element: LoginPage, withLayout: false },
  { path: "/register", element: RegisterPage, withLayout: false },
  { path: "/signup", element: RegisterPage, withLayout: false },
  { path: "/forgot-password", element: ForgotPasswordPage },
];

export const studentRoutes = [
  { path: "/student/dashboard", element: HomePage },
  { path: "/student/directory", element: HomePage },
  { path: "/student/mentorship", element: HomePage },
  { path: "/student/chat", element: HomePage },
  { path: "/student/jobs", element: HomePage },
  { path: "/student/events", element: HomePage },
  { path: "/student/resume", element: HomePage },
];

export const alumniRoutes = [
  { path: "/alumni/dashboard", element: HomePage },
  { path: "/alumni/requests", element: HomePage },
  { path: "/alumni/chat", element: HomePage },
  { path: "/alumni/referrals", element: HomePage },
  { path: "/alumni/events", element: HomePage },
];

export const adminRoutes = [
  { path: "/admin/dashboard", element: HomePage },
  { path: "/admin/analytics", element: HomePage },
  { path: "/admin/events", element: HomePage },
  { path: "/admin/settings", element: HomePage },
];

export const commonProtectedRoutes = [
  { path: "/notifications", element: HomePage },
  { path: "/profile", element: HomePage },
];
