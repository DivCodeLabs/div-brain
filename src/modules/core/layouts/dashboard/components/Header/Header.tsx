import { useTheme } from "@/modules/core/theme/useTheme";
import type { BreadcrumbItem } from "../Breadcrumb/Breadcrumb";
import { Breadcrumb } from "../Breadcrumb/Breadcrumb";
import styles from "./Header.module.scss";

interface HeaderProps {
  breadcrumbs?: BreadcrumbItem[];
  hasNotifications?: boolean;
  onNotifications?: () => void;
  onSearch?: () => void;
}

const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const HelpIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const PlusIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const SunIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export const Header = ({
  breadcrumbs = [],
  hasNotifications = false,
  onNotifications,
  onSearch,
}: HeaderProps) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Breadcrumb items={breadcrumbs} />
      </div>

      <div className={styles.center}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}><SearchIcon /></span>
          <input
            className={styles.searchInput}
            type="search"
            placeholder="Buscar clientes, productos, órdenes…"
            onFocus={onSearch}
            readOnly={!!onSearch}
          />
          <kbd className={styles.searchKbd}>⌘K</kbd>
        </div>
      </div>

      <div className={styles.right}>
        <button
          type="button"
          className={styles.iconBtn}
          aria-label="Notificaciones"
          onClick={onNotifications}
        >
          <BellIcon />
          {hasNotifications && <span className={styles.notifDot} />}
        </button>

        <button type="button" className={styles.iconBtn} aria-label="Ayuda">
          <HelpIcon />
        </button>

        <button
          type="button"
          className={`${styles.iconBtn} ${styles.themeBtn}`}
          aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          title={isDark ? "Modo claro" : "Modo oscuro"}
          onClick={toggleTheme}
        >
          <span className={`${styles.themeIcon} ${isDark ? styles.themeIconVisible : styles.themeIconHidden}`}>
            <SunIcon />
          </span>
          <span className={`${styles.themeIcon} ${!isDark ? styles.themeIconVisible : styles.themeIconHidden}`}>
            <MoonIcon />
          </span>
        </button>

        <div className={styles.sep} />

        <button type="button" className={styles.createBtn}>
          <PlusIcon />
          <span>Crear</span>
        </button>
      </div>
    </header>
  );
};
