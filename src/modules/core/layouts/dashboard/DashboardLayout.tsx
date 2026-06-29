import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Sidebar, type NavItem } from "./components/Sidebar/Sidebar";
import { Header } from "./components/Header/Header";
import type { BreadcrumbItem } from "./components/Breadcrumb/Breadcrumb";
import { Particles } from "@/modules/landing/components/Particles/Particles";
import {
  DashboardTweaksPanel,
  useDashboardConfig,
} from "./DashboardTweaksPanel";
import styles from "./DashboardLayout.module.scss";

const TWEAKS_ENABLED = import.meta.env.VITE_ENABLE_DASHBOARD_TWEAKS === "true";

// ─── Nav config ───────────────────────────────────────────────────

const DashboardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
  </svg>
);
const ClientIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const ProductIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
    <path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>
  </svg>
);
const SalesIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
  </svg>
);
const InventoryIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
  </svg>
);
const PurchaseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>
);
const ReportIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
  </svg>
);
const AIIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z"/>
    <circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/>
  </svg>
);
const SettingsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);

const NAV: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
  { id: "clientes",  label: "Clientes",  icon: <ClientIcon />,    path: "/clientes" },
  { id: "productos", label: "Productos", icon: <ProductIcon />,   path: "/productos" },
  { id: "ventas",    label: "Ventas",    icon: <SalesIcon />,     path: "/ventas" },
  {
    id: "inventario", label: "Inventario", icon: <InventoryIcon />,
    children: [
      { id: "inv-movimientos", label: "Movimientos", icon: <span />, path: "/inventario/movimientos" },
      { id: "inv-ajustes",     label: "Ajustes",     icon: <span />, path: "/inventario/ajustes" },
      { id: "inv-bodegas",     label: "Bodegas",     icon: <span />, path: "/inventario/bodegas" },
    ],
  },
  { id: "compras",  label: "Compras",  icon: <PurchaseIcon />, path: "/compras" },
  { id: "reportes", label: "Reportes", icon: <ReportIcon />,   path: "/reportes" },
  { id: "ia",       label: "IA",       icon: <AIIcon />,       path: "/ia",       badge: 1 },
];

const NAV_FOOTER: NavItem[] = [
  { id: "configuracion", label: "Configuración", icon: <SettingsIcon />, path: "/configuracion" },
];

// ─── Breadcrumb builder ───────────────────────────────────────────

const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  clientes: "Clientes",
  productos: "Productos",
  ventas: "Ventas",
  inventario: "Inventario",
  movimientos: "Movimientos",
  ajustes: "Ajustes",
  bodegas: "Bodegas",
  compras: "Compras",
  reportes: "Reportes",
  ia: "IA",
  configuracion: "Configuración",
};

function useBreadcrumbs(): BreadcrumbItem[] {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);
  const crumbs: BreadcrumbItem[] = [{ label: "DivBrain", href: "/dashboard" }];
  let path = "";
  segments.forEach((seg, i) => {
    path += `/${seg}`;
    const label = routeLabels[seg] ?? seg;
    crumbs.push(i < segments.length - 1 ? { label, href: path } : { label });
  });
  return crumbs;
}

// ─── Layout ───────────────────────────────────────────────────────

export const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const breadcrumbs = useBreadcrumbs();
  const location = useLocation();

  const { config, update, reset } = useDashboardConfig(TWEAKS_ENABLED);

  const isPremium = config.skin === "premium";

  // Sync data-skin to <html> so SCSS modules can use :global([data-skin="premium"])
  useEffect(() => {
    document.documentElement.setAttribute("data-skin", config.skin);
    return () => document.documentElement.removeAttribute("data-skin");
  }, [config.skin]);

  // Sync --db-accent and --db-orb-op to <html> for global CSS cascade
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--db-accent", config.accent);
    root.style.setProperty("--db-orb-op", String(config.glowIntensity / 100));
    return () => {
      root.style.removeProperty("--db-accent");
      root.style.removeProperty("--db-orb-op");
    };
  }, [config.accent, config.glowIntensity]);

  // Close mobile sidebar on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  return (
    <div
      className={styles.app}
      data-particles={isPremium && config.particles ? "on" : "off"}
    >
      {/* Premium ambient backdrop */}
      {isPremium && (
        <>
          <div className="db-ambient" aria-hidden="true">
            <div className="db-ambient__grid" />
            <div className="db-orb db-orb--a" />
            <div className="db-orb db-orb--b" />
            <div className="db-orb db-orb--c" />
          </div>
          {config.particles && (
            <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
              <Particles count={70} className="lp-particles" />
            </div>
          )}
        </>
      )}

      {/* Mobile overlay */}
      <div
        className={`${styles.overlay} ${mobileOpen ? styles.visible : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden
      />

      <Sidebar
        nav={NAV}
        navFooter={NAV_FOOTER}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        userName="Ariel Ramos"
        userRole="CEO · DivCode"
      />

      <div className={`${styles.main} ${collapsed ? styles.collapsed : ""}`}>
        <Header
          breadcrumbs={breadcrumbs}
          hasNotifications={true}
        />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>

      {TWEAKS_ENABLED && (
        <DashboardTweaksPanel config={config} update={update} reset={reset} />
      )}
    </div>
  );
};
