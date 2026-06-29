import { Link } from "react-router";
import { ArrowRight, Play, ShieldCheck, Star } from "lucide-react";
import type { HeroLayout } from "../../preview/landingPreview.types";
import { Particles } from "../Particles/Particles";
import { WindowChrome } from "../WindowChrome/WindowChrome";
import { MockDashboard } from "../mockups/MockDashboard";
import { MiniNotif } from "../mockups/MiniCards";
import styles from "./Hero.module.scss";
import "../../components/mockups/mockups.scss";

interface HeroProps {
  layout?:           HeroLayout;
  particlesEnabled?: boolean;
}

export function Hero({ layout = "split", particlesEnabled = true }: HeroProps) {
  return (
    <section className={styles.hero} id="hero" data-layout={layout}>
      {particlesEnabled && (
        <div className={styles.particles}>
          <Particles count={90} />
        </div>
      )}

      <div className={styles.content}>
        {/* Pill */}
        <div className={styles.pill}>
          <span>New</span>
          DivCode 2.0 — AI-powered business OS is live
        </div>

        {/* Heading */}
        <h1 className={styles.heading}>
          Run your entire business<br />
          <em>from one platform</em>
        </h1>

        <p className={styles.subheading}>
          DivCode connects sales, inventory, customers and automation in one intelligent workspace — so you can make faster decisions, cut manual work, and grow with confidence.
        </p>

        {/* CTAs */}
        <div className={styles.ctas}>
          <Link to="/registro" className={styles.btnPrimary}>
            Get started free <ArrowRight size={16} />
          </Link>
          <a href="#features" className={styles.btnGhost}>
            <Play size={15} fill="currentColor" /> See it in action
          </a>
        </div>

        {/* Trust badges */}
        <div className={styles.trust}>
          <span><ShieldCheck size={14} /> SOC 2 Type II</span>
          <span><ShieldCheck size={14} /> GDPR Compliant</span>
          <span><Star size={14} fill="currentColor" /> 4.9/5 on G2</span>
        </div>

        {/* Stage */}
        <div className={styles.stage}>
          <div className={styles.stageGlow} />

          {/* <div className={`${styles.floatCard} mk`} style={{ fontFamily: "inherit" }}>
            <MiniMetric />
          </div> */}
          <div className={`${styles.floatCard} mk`} style={{ fontFamily: "inherit" }}>
            <MiniNotif />
          </div>
          
          <WindowChrome className={styles.win}>
            <MockDashboard />
          </WindowChrome>

          
        </div>
      </div>
    </section>
  );
}
