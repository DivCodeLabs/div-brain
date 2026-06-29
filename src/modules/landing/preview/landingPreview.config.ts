import type {
  LandingPreviewConfig,
  HeroLayout,
  AccentGlow,
  ParticlesMode,
  PreviewTheme,
} from "./landingPreview.types";

export const DEFAULT_PREVIEW: LandingPreviewConfig = {
  heroLayout: "split",
  theme:      "dark",
  accentGlow: "mixed",
  particles:  "enabled",
};

export interface OptionDef<T extends string> {
  value: T;
  label: string;
  hint:  string;
}

export interface ControlDef<T extends string> {
  key:     keyof LandingPreviewConfig;
  label:   string;
  options: OptionDef<T>[];
}

// Typed per-control so .value is the correct union, not widened to string
export const PREVIEW_CONTROLS: [
  ControlDef<HeroLayout>,
  ControlDef<PreviewTheme>,
  ControlDef<AccentGlow>,
  ControlDef<ParticlesMode>,
] = [
  {
    key:   "heroLayout",
    label: "Hero Layout",
    options: [
      { value: "split",     label: "Split",     hint: "Text + mockup centered" },
      { value: "aurora",    label: "Aurora",    hint: "Centered with color waves" },
      { value: "spotlight", label: "Spotlight", hint: "Dramatic center focus" },
    ],
  },
  {
    key:   "theme",
    label: "Theme",
    options: [
      { value: "light", label: "Light", hint: "Clean & minimal" },
      { value: "dark",  label: "Dark",  hint: "Deep ocean & elegant" },
    ],
  },
  {
    key:   "accentGlow",
    label: "Accent Glow",
    options: [
      { value: "turquoise", label: "Turquoise", hint: "Celeste dominant" },
      { value: "blue",      label: "Blue",      hint: "Azul dominant" },
      { value: "mixed",     label: "Mixed",     hint: "Full brand gradient" },
    ],
  },
  {
    key:   "particles",
    label: "Particles",
    options: [
      { value: "enabled",  label: "On",  hint: "Bioluminescent canvas" },
      { value: "disabled", label: "Off", hint: "Static background" },
    ],
  },
];
