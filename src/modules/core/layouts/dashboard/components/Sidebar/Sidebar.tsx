import { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router";
import styles from "./Sidebar.module.scss";

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path?: string;
  badge?: number;
  children?: Omit<NavItem, "children">[];
}

interface SidebarProps {
  nav: NavItem[];
  navFooter?: NavItem[];
  collapsed: boolean;
  onToggle: () => void;
  userName?: string;
  userRole?: string;
  userInitials?: string;
  onLogout?: () => void;
  onProfile?: () => void;
  onSettings?: () => void;
}

function UserInitials({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return <span>{initials}</span>;
}

export const Sidebar = ({
  nav,
  navFooter = [],
  collapsed,
  onToggle,
  userName = "Usuario",
  userRole = "",
  onLogout,
  onProfile,
  onSettings,
}: SidebarProps) => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isGroupActive = (item: NavItem) =>
    item.children?.some((c) => c.path && location.pathname.startsWith(c.path)) ?? false;

  const renderItem = (item: NavItem) => {
    if (item.children?.length) {
      const active = isGroupActive(item);
      const open = !collapsed && (expandedGroups[item.id] ?? active);

      return (
        <div key={item.id} className={styles.navGroup}>
          <button
            type="button"
            className={`${styles.navItem} ${active ? styles.active : ""}`}
            onClick={() => collapsed ? undefined : toggleGroup(item.id)}
            title={collapsed ? item.label : undefined}
            aria-expanded={open}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
            {!collapsed && (
              <svg
                className={`${styles.navCaret} ${open ? styles.open : ""}`}
                width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            )}
            {collapsed && active && <span className={styles.navBadgeDot} />}
          </button>

          {open && (
            <div className={styles.navSub}>
              {item.children.map((child) => (
                <NavLink
                  key={child.id}
                  to={child.path ?? "#"}
                  className={({ isActive }) =>
                    `${styles.navSubItem} ${isActive ? styles.active : ""}`
                  }
                >
                  <span className={styles.navSubDot} />
                  <span>{child.label}</span>
                </NavLink>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <NavLink
        key={item.id}
        to={item.path ?? "#"}
        title={collapsed ? item.label : undefined}
        className={({ isActive }) =>
          `${styles.navItem} ${isActive ? styles.active : ""}`
        }
      >
        <span className={styles.navIcon}>{item.icon}</span>
        {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
        {!collapsed && item.badge ? (
          <span style={{
            marginLeft: "auto",
            fontSize: "var(--text-xs)",
            fontWeight: 700,
            color: "var(--brand-celeste)",
            background: "rgba(36,187,229,0.12)",
            borderRadius: "var(--radius-full)",
            padding: "1px 7px",
          }}>
            {item.badge}
          </span>
        ) : null}
        {collapsed && item.badge ? <span className={styles.navBadgeDot} /> : null}
      </NavLink>
    );
  };

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
      {/* Brand */}
      <div className={styles.brand}>
        <img
          className={styles.brandIso}
          src="/icons.svg#divcode-iso"
          alt="DivCode"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        {!collapsed && (
          <span className={styles.brandName}>
            Div<span>Brain</span>
          </span>
        )}
        <button
          type="button"
          className={styles.collapseBtn}
          onClick={onToggle}
          aria-label={collapsed ? "Expandir menú" : "Colapsar menú"}
        >
          {collapsed ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          )}
        </button>
      </div>

      {/* Main nav */}
      <nav className={styles.nav}>
        {!collapsed && <div className={styles.sectionLabel}>Operación</div>}
        {nav.map(renderItem)}
      </nav>

      {/* Footer nav */}
      {navFooter.length > 0 && (
        <nav className={styles.navFooter}>
          {navFooter.map(renderItem)}
        </nav>
      )}

      {/* User */}
      <div className={styles.userWrap} ref={userRef}>
        {menuOpen && (
          <div className={styles.userMenu} role="menu">
            <div className={styles.userMenuCard}>
              <div className={styles.userAvatar}>
                <UserInitials name={userName} />
              </div>
              <div>
                <div className={styles.userMenuName}>{userName}</div>
                {userRole && <div className={styles.userMenuRole}>{userRole}</div>}
              </div>
            </div>

            {onProfile && (
              <button
                type="button"
                className={styles.userMenuItem}
                role="menuitem"
                onClick={() => { setMenuOpen(false); onProfile(); }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                </svg>
                Perfil
              </button>
            )}

            {onSettings && (
              <button
                type="button"
                className={styles.userMenuItem}
                role="menuitem"
                onClick={() => { setMenuOpen(false); onSettings(); }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                Configuración
              </button>
            )}

            <div className={styles.userMenuSep} />

            {onLogout && (
              <button
                type="button"
                className={`${styles.userMenuItem} ${styles.danger}`}
                role="menuitem"
                onClick={() => { setMenuOpen(false); onLogout(); }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Cerrar sesión
              </button>
            )}
          </div>
        )}

        <button
          type="button"
          className={`${styles.userBtn} ${menuOpen ? styles.open : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          title={collapsed ? userName : undefined}
        >
          <div className={styles.userAvatar}>
            <UserInitials name={userName} />
          </div>
          {!collapsed && (
            <div className={styles.userMeta}>
              <span className={styles.userName}>{userName}</span>
              {userRole && <span className={styles.userRole}>{userRole}</span>}
            </div>
          )}
          {!collapsed && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--sidebar-fg)", flexShrink: 0 }}>
              <polyline points="8 9 12 5 16 9" />
              <polyline points="16 15 12 19 8 15" />
            </svg>
          )}
        </button>
      </div>
    </aside>
  );
};
