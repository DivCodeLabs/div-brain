import { lazy, Suspense } from "react";

const Login = lazy(() => import("@/modules/auth/Login"));
const Registro = lazy(() => import("@/modules/auth/Registro"));
const RecuperarContrasena = lazy(() => import("@/modules/auth/RecuperarContrasena"));

export const publicRoutes = [
  {
    path: "login",
    element: (
      <Suspense fallback={null}>
        <Login />
      </Suspense>
    ),
  },
  {
    path: "registro",
    element: (
      <Suspense fallback={null}>
        <Registro />
      </Suspense>
    ),
  },
  {
    path: "recuperar-contrasena",
    element: (
      <Suspense fallback={null}>
        <RecuperarContrasena />
      </Suspense>
    ),
  },
];
