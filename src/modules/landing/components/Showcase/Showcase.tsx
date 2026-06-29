import { ArrowRight } from "lucide-react";
import { SHOWCASE, type MockupKey } from "../../landing.data";
import { WindowChrome } from "../WindowChrome/WindowChrome";
import { MockDashboard } from "../mockups/MockDashboard";
import { MockCRM } from "../mockups/MockCRM";
import { MockInventory } from "../mockups/MockInventory";
import { MockAutomation } from "../mockups/MockAutomation";
import styles from "./Showcase.module.scss";

const MOCKUP_MAP: Record<MockupKey, React.ComponentType> = {
  MockDashboard,
  MockCRM,
  MockInventory,
  MockAutomation,
};

export function Showcase() {
  return (
    <section className={styles.section} id="showcase">
      <div className={styles.inner}>
        <div className={`${styles.head} reveal`}>
          <span className={styles.tag}>Product</span>
          <h2 className={styles.title}>A complete view of your business</h2>
          <p className={styles.sub}>
            Every module built to work together — sharing the same data, the same customers, the same source of truth.
          </p>
        </div>

        <div className={styles.rows}>
          {SHOWCASE.map(({ tag, title, body, mockup, accent }, i) => {
            const MockComponent = MOCKUP_MAP[mockup];
            const isEven = i % 2 === 1;
            return (
              <div
                key={tag}
                className={`${styles.row}${isEven ? ` ${styles.reversed}` : ""} reveal`}
              >
                <div className={styles.text}>
                  <span className={styles.rowTag} style={{ color: accent }}>{tag}</span>
                  <h3 className={styles.rowTitle}>{title}</h3>
                  <p className={styles.rowBody}>{body}</p>
                  <a href="#" className={styles.cta}>
                    Learn more <ArrowRight size={15} />
                  </a>
                </div>

                <div className={styles.visual}>
                  <div className={styles.glow} style={{ background: `radial-gradient(circle, ${accent} 0%, transparent 70%)` }} />
                  <WindowChrome>
                    <MockComponent />
                  </WindowChrome>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
