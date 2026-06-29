import { Star } from "lucide-react";
import { TESTIMONIALS } from "../../landing.data";
import styles from "./Testimonials.module.scss";

export function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.inner}>
        <div className={`${styles.head} reveal`}>
          <span className={styles.tag}>Testimonials</span>
          <h2 className={styles.title}>Loved by operations teams</h2>
        </div>

        <div className={`${styles.grid} reveal-group`}>
          {TESTIMONIALS.map(({ quote, name, role, stars }) => (
            <div key={name} className={`${styles.card} reveal`}>
              <div className={styles.stars}>
                {Array.from({ length: stars }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className={styles.quote}>"{quote}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{name[0]}</div>
                <div>
                  <div className={styles.name}>{name}</div>
                  <div className={styles.role}>{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
