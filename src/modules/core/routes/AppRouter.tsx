import { createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";
import { PublicLayout } from "../layouts/public/PublicLayout";
import { DashboardLayout } from "../layouts/dashboard/DashboardLayout";
import { publicRoutes } from "./public.routes";
import { privateRoutes } from "./private.routes";
import { PrivateGuard } from "./PrivateGuard";

const Landing = lazy(() => import("@/modules/landing/Landing"));

export const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={null}>
            <Landing />
          </Suspense>
        ),
      },
      ...publicRoutes,
    ],
  },
  {
    element: <PrivateGuard />,
    children: [
      {
        element: <DashboardLayout />,
        children: privateRoutes,
      },
    ],
  },
  {
    path: "*",
    element: (
      <div style={{ display: "grid", placeItems: "center", minHeight: "100dvh", fontFamily: "var(--font-sans)" }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "4rem", fontWeight: 700, color: "var(--text-strong)" }}>404</h1>
          <p style={{ color: "var(--text-muted)", marginTop: "1rem" }}>Página no encontrada</p>
        </div>
      </div>
    ),
  },
]);
