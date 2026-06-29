import { useScrollReveal } from "./hooks/useScrollReveal";
import { useLandingPreview } from "./preview/useLandingPreview";
import { LandingPreviewPanel } from "./preview/LandingPreviewPanel";
import { Ambient } from "./components/Ambient/Ambient";
import { Navbar } from "./components/Navbar/Navbar";
import { Hero } from "./components/Hero/Hero";
import { TrustedBy } from "./components/TrustedBy/TrustedBy";
import { Features } from "./components/Features/Features";
import { Showcase } from "./components/Showcase/Showcase";
import { WhyStats } from "./components/WhyStats/WhyStats";
import { HowItWorks } from "./components/HowItWorks/HowItWorks";
import { Security } from "./components/Security/Security";
import { Testimonials } from "./components/Testimonials/Testimonials";
import { FAQ } from "./components/FAQ/FAQ";
import { FinalCTA } from "./components/FinalCTA/FinalCTA";
import { Footer } from "./components/Footer/Footer";
import styles from "./Landing.module.scss";

const PREVIEW_ENABLED = import.meta.env.VITE_ENABLE_LANDING_PREVIEW === "true";

export default function Landing() {
  useScrollReveal();
  const { config, update, reset } = useLandingPreview(PREVIEW_ENABLED);

  return (
    <div
      className={styles.landing}
      data-accent-glow={config.accentGlow}
    >
      {/* Fixed ambient background — always below everything */}
      <Ambient />

      {/* Navigation */}
      <Navbar />

      {/* Page content */}
      <div>
        <Hero
          layout={config.heroLayout}
          particlesEnabled={config.particles === "enabled"}
        />
        <TrustedBy />
        <Features />
        <Showcase />
        <WhyStats />
        <HowItWorks />
        <Security />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </div>

      <Footer />

      {/* Dev-only floating preview panel — hidden in production */}
      {PREVIEW_ENABLED && (
        <LandingPreviewPanel config={config} update={update} reset={reset} />
      )}
    </div>
  );
}
