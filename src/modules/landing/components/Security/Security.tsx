import { ShieldCheck, Lock, Globe, Cpu } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BADGES } from "../../landing.data";
import { JellyfishMark } from "../JellyfishMark/JellyfishMark";
import styles from "./Security.module.scss";

const ICON_MAP: Record<string, LucideIcon> = { ShieldCheck, Lock, Globe, Cpu };

export function Security() {
  return (
    <section className={styles.section} id="security">
      <div className={styles.inner}>
        {/* Text */}
        <div className="reveal">
          <span className={styles.tag}>Security</span>
          <h2 className={styles.title}>Enterprise-grade security, out of the box</h2>
          <p className={styles.body}>
            Your business data is sensitive. DivCode is built from the ground up to keep it private, protected, and available — with zero compromise on compliance.
          </p>
          <div className={styles.badges}>
            {BADGES.map(({ icon, label }) => {
              const Icon = ICON_MAP[icon];
              return (
                <div key={label} className={styles.badge}>
                  <div className={styles.badgeIcon}>
                    {Icon && <Icon size={16} strokeWidth={1.75} />}
                  </div>
                  {label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual */}
        <div className={`${styles.visual} reveal`}>
          <div className={styles.jellyGlow} />
          <div className={styles.jellyWrap}>
            <JellyfishMark size={260} />
          </div>
          <div className={styles.certCard}>
            <span />
            SOC 2 Type II Certified
          </div>
        </div>
      </div>
    </section>
  );
}
