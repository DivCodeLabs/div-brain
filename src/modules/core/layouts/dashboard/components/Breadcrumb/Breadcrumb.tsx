import { Link } from "react-router";
import styles from "./Breadcrumb.module.scss";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const ChevronRight = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const Breadcrumb = ({ items }: BreadcrumbProps) => {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <div key={i} className={styles.item}>
            {i > 0 && (
              <span className={styles.separator} aria-hidden>
                <ChevronRight />
              </span>
            )}
            {!isLast && item.href ? (
              <Link to={item.href} className={styles.link}>
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? styles.current : styles.link} aria-current={isLast ? "page" : undefined}>
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
};
