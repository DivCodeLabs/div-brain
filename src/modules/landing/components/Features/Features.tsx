import {
  LayoutDashboard, Users, Package, Workflow, PieChart, Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FEATURES } from "../../landing.data";
import styles from "./Features.module.scss";

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard, Users, Package, Workflow, PieChart, Sparkles,
};

export function Features() {
  return (
    <section className={styles.section} id="features">
      <div className={styles.inner}>
        <div className={`${styles.head} reveal`}>
          <span className={styles.tag}>Features</span>
          <h2 className={styles.title}>Everything your business needs in one place</h2>
          <p className={styles.sub}>
            No more app-switching. DivCode brings sales, inventory, customers, automation and AI together so your whole team operates from a single source of truth.
          </p>
        </div>

        <div className={`${styles.grid} reveal-group`}>
          {FEATURES.map(({ icon, title, body }) => {
            const Icon = ICON_MAP[icon];
            return (
              <div key={title} className={`${styles.card} reveal`}>
                <div className={styles.iconWrap}>
                  {Icon && <Icon size={20} strokeWidth={1.75} />}
                </div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardBody}>{body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
