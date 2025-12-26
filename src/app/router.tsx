import { createBrowserRouter, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { ProtectedRoute, GuestRoute } from "../shared/ProtectedRoute";
import LoadingSpinner from "../shared/LoadingSpinner";

const LoginPage = lazy(() => import("../auth/LoginPage"));
const DashboardPage = lazy(() => import("../pages/ DashboardPage"));

export const router = createBrowserRouter([
  {
    path: "/login",
    element: (
      <GuestRoute>
        <Suspense fallback={<LoadingSpinner />}>
          <LoginPage />
        </Suspense>
      </GuestRoute>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Suspense fallback={<LoadingSpinner />}>
          <DashboardPage />
        </Suspense>
      </ProtectedRoute>
    ),
  },
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
]);
