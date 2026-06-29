export type HeroLayout    = "split" | "aurora" | "spotlight";
export type AccentGlow    = "turquoise" | "blue" | "mixed";
export type ParticlesMode = "enabled" | "disabled";
export type PreviewTheme  = "light" | "dark";

export interface LandingPreviewConfig {
  heroLayout: HeroLayout;
  theme:      PreviewTheme;
  accentGlow: AccentGlow;
  particles:  ParticlesMode;
}
