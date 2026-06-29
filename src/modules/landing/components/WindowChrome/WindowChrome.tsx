import type { ReactNode } from "react";
import styles from "./WindowChrome.module.scss";

interface WindowChromeProps {
  url?: string;
  children: ReactNode;
  className?: string;
}

export function WindowChrome({ url = "app.divcode.io", children, className }: WindowChromeProps) {
  return (
    <div className={`${styles.win}${className ? ` ${className}` : ""}`}>
      <div className={styles.bar}>
        <div className={styles.dots}>
          <span /><span /><span />
        </div>
        <div className={styles.url}>{url}</div>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
