import { Link } from "react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import { JellyfishMark } from "../JellyfishMark/JellyfishMark";
import styles from "./FinalCTA.module.scss";

export function FinalCTA() {
  return (
    <section className={styles.section} id="cta">
      <div className={`${styles.card} reveal-scale`}>
        <div className={styles.jellyWrap}>
          <JellyfishMark size={320} />
        </div>
        <div className={styles.glow} />

        <div className={styles.content}>
          <div className={styles.badge}>Start for free today</div>

          <h2 className={styles.title}>
            Your business deserves<br />
            <em>better infrastructure</em>
          </h2>

          <p className={styles.sub}>
            Join thousands of companies running smarter with DivCode. No credit card. No contracts. Cancel anytime.
          </p>

          <div className={styles.ctas}>
            <Link to="/registro" className={styles.btnPrimary}>
              Get started free <ArrowRight size={17} />
            </Link>
            <a href="#" className={styles.btnGhost}>
              <CalendarDays size={17} /> Book a demo
            </a>
          </div>

          <p className={styles.note}>14-day free trial · No credit card required</p>
        </div>
      </div>
    </section>
  );
}
