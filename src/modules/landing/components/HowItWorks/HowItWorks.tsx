import { STEPS } from "../../landing.data";
import styles from "./HowItWorks.module.scss";

export function HowItWorks() {
  return (
    <section className={styles.section} id="how">
      <div className={styles.inner}>
        <div className={`${styles.head} reveal`}>
          <span className={styles.tag}>How it works</span>
          <h2 className={styles.title}>Up and running in 48 hours</h2>
          <p className={styles.sub}>
            No lengthy implementation. No consultants. Just connect, configure, and go.
          </p>
        </div>

        <div className={`${styles.steps} reveal-group`}>
          {STEPS.map(({ n, title, body }) => (
            <div key={n} className={`${styles.step} reveal`}>
              <div className={styles.numWrap}>
                <span className={styles.num}>{n}</span>
              </div>
              <h3 className={styles.stepTitle}>{title}</h3>
              <p className={styles.stepBody}>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
