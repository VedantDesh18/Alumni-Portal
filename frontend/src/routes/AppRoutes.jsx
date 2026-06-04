import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "@routes/ProtectedRoute";
import { RoleRoute } from "@routes/RoleRoute";
import { AuthLayout } from "@layouts/AuthLayout";
import { DashboardLayout } from "@layouts/DashboardLayout";
import { AdminLayout } from "@layouts/AdminLayout";
import { PageLoader } from "@shared/ui/PageLoader";
import {
  adminRoutes,
  alumniRoutes,
  commonProtectedRoutes,
  publicRoutes,
  studentRoutes,
} from "@routes/routeConfig";

const HomePage = lazy(() => import("@features/feed/pages/FeedPage.jsx"));

function RouteElement({ Component, withLayout = null }) {
  if (!withLayout) {
    return <Component />;
  }

  const Layout = withLayout;
  return (
    <Layout>
      <Component />
    </Layout>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />

        {publicRoutes.map(({ path, element: Component, withLayout = true }) => (
          <Route
            key={path}
            path={path}
            element={
              <RouteElement
                Component={Component}
                withLayout={withLayout ? AuthLayout : null}
              />
            }
          />
        ))}

        <Route element={<ProtectedRoute />}>
          {commonProtectedRoutes.map(({ path, element: Component }) => (
            <Route
              key={path}
              path={path}
              element={<RouteElement Component={Component} withLayout={DashboardLayout} />}
            />
          ))}

          <Route element={<RoleRoute roles={["student"]} />}>
            {studentRoutes.map(({ path, element: Component }) => (
              <Route
                key={path}
                path={path}
                element={
                  <RouteElement Component={Component} withLayout={DashboardLayout} />
                }
              />
            ))}
          </Route>

          <Route element={<RoleRoute roles={["alumni"]} />}>
            {alumniRoutes.map(({ path, element: Component }) => (
              <Route
                key={path}
                path={path}
                element={
                  <RouteElement Component={Component} withLayout={DashboardLayout} />
                }
              />
            ))}
          </Route>

          <Route element={<RoleRoute roles={["admin"]} />}>
            {adminRoutes.map(({ path, element: Component }) => (
              <Route
                key={path}
                path={path}
                element={<RouteElement Component={Component} withLayout={AdminLayout} />}
              />
            ))}
          </Route>
        </Route>

        <Route path="/unauthorized" element={<div className="p-6">Unauthorized</div>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
