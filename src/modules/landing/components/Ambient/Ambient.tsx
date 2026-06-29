import styles from "./Ambient.module.scss";

export function Ambient() {
  return (
    <div className={styles.ambient} aria-hidden="true">
      <div className={styles.grid} />
      <div className={styles.orb} />
      <div className={styles.orb} />
      <div className={styles.orb} />
    </div>
  );
}
