import { LOGOS } from "../../landing.data";
import styles from "./TrustedBy.module.scss";

export function TrustedBy() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.label}>Trusted by fast-growing companies</p>
        <div className={styles.logos}>
          {LOGOS.map(({ name, label }) => (
            <div key={name} className={styles.logo}>
              <svg viewBox="0 0 20 20" fill="currentColor">
                <rect width="20" height="20" rx="5" opacity="0.4" />
                <text x="10" y="14" textAnchor="middle" fontSize="11" fontWeight="900" fill="currentColor">{name[0]}</text>
              </svg>
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
