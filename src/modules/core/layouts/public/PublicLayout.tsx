import { Outlet } from "react-router";
import styles from "./PublicLayout.module.scss";

export const PublicLayout = () => {
  return (
    <div className={styles.layout}>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};
