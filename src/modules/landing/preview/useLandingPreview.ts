import { useState, useCallback, useEffect } from "react";
import { useTheme } from "@/modules/core/theme/useTheme";
import type { LandingPreviewConfig } from "./landingPreview.types";
import { DEFAULT_PREVIEW } from "./landingPreview.config";

const STORAGE_KEY = "divbrain-landing-preview";

function readConfig(): LandingPreviewConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_PREVIEW, ...JSON.parse(raw) };
  } catch {}
  return { ...DEFAULT_PREVIEW };
}

function saveConfig(config: LandingPreviewConfig) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {}
}

// `enabled` must be a build-time constant (VITE_ENABLE_LANDING_PREVIEW).
// When false: returns DEFAULT_PREVIEW and never touches theme or localStorage.
export function useLandingPreview(enabled: boolean) {
  const { setTheme } = useTheme();
  const [config, setConfigState] = useState<LandingPreviewConfig>(
    enabled ? readConfig : () => DEFAULT_PREVIEW,
  );

  // Bridge: when the preview panel changes the theme, sync with ThemeProvider.
  // Skipped entirely in production so user's own theme preference is never touched.
  useEffect(() => {
    if (!enabled) return;
    setTheme(config.theme);
  }, [enabled, config.theme, setTheme]);

  const update = useCallback(
    <K extends keyof LandingPreviewConfig>(key: K, value: LandingPreviewConfig[K]) => {
      if (!enabled) return;
      setConfigState((prev) => {
        const next = { ...prev, [key]: value };
        saveConfig(next);
        return next;
      });
    },
    [enabled],
  );

  const reset = useCallback(() => {
    if (!enabled) return;
    saveConfig(DEFAULT_PREVIEW);
    setConfigState(DEFAULT_PREVIEW);
    setTheme(DEFAULT_PREVIEW.theme);
  }, [enabled, setTheme]);

  return { config, update, reset };
}
