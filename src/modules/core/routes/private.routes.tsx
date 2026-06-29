import { Navigate } from "react-router";
import { Client } from "../../client/Client";

const Placeholder = ({ title }: { title: string }) => (
  <div style={{ padding: "2rem", fontFamily: "var(--font-sans)", color: "var(--text-body)" }}>
    <h2 style={{ color: "var(--text-strong)", marginBottom: "0.5rem" }}>{title}</h2>
    <p style={{ color: "var(--text-muted)" }}>Módulo en construcción.</p>
  </div>
);

export const privateRoutes = [
  { index: true, element: <Navigate to="/dashboard" replace /> },
  { path: "dashboard",   element: <Placeholder title="Dashboard" /> },
  { path: "clientes",    element: <Client /> },
  { path: "productos",   element: <Placeholder title="Productos" /> },
  { path: "ventas",      element: <Placeholder title="Ventas" /> },
  { path: "inventario/movimientos", element: <Placeholder title="Inventario · Movimientos" /> },
  { path: "inventario/ajustes",     element: <Placeholder title="Inventario · Ajustes" /> },
  { path: "inventario/bodegas",     element: <Placeholder title="Inventario · Bodegas" /> },
  { path: "compras",     element: <Placeholder title="Compras" /> },
  { path: "reportes",    element: <Placeholder title="Reportes" /> },
  { path: "ia",          element: <Placeholder title="Inteligencia Artificial" /> },
  { path: "configuracion", element: <Placeholder title="Configuración" /> },
];
