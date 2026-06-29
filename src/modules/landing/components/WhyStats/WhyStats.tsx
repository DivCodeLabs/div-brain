import { STATS } from "../../landing.data";
import styles from "./WhyStats.module.scss";

export function WhyStats() {
  return (
    <section className={styles.section} id="why">
      <div className={styles.inner}>
        <div className={`${styles.head} reveal`}>
          <span className={styles.tag}>Why DivCode</span>
          <h2 className={styles.title}>The numbers speak for themselves</h2>
          <p className={styles.sub}>
            Companies that consolidate on DivCode consistently report less busywork, faster decisions, and more time for what actually matters.
          </p>
        </div>

        <div className={`${styles.grid} reveal-group`}>
          {STATS.map(({ value, label }) => (
            <div key={label} className={`${styles.card} reveal`}>
              <div className={styles.value}>{value}</div>
              <div className={styles.label}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
