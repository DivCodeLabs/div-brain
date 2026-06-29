import { useState, useCallback } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { useTheme } from "@/modules/core/theme/useTheme";
import styles from "./DashboardTweaksPanel.module.scss";

// ─── Types ────────────────────────────────────────────────────────────────────

export type DashboardSkin = "premium" | "clean";

export interface DashboardConfig {
  skin:          DashboardSkin;
  accent:        string;
  particles:     boolean;
  glowIntensity: number;
}

// ─── Persistence ──────────────────────────────────────────────────────────────

const STORAGE_KEY = "divbrain-dashboard-config";

const DEFAULT_CONFIG: DashboardConfig = {
  skin:          "premium",
  accent:        "#24bbe5",
  particles:     true,
  glowIntensity: 100,
};

const ACCENT_OPTIONS = [
  { value: "#24bbe5", label: "Cyan" },
  { value: "#34d39a", label: "Mint" },
  { value: "#548fcc", label: "Blue" },
  { value: "#7a5ae0", label: "Purple" },
];

function readConfig(): DashboardConfig {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return { ...DEFAULT_CONFIG, ...JSON.parse(stored) };
  } catch {
    // ignore
  }
  return DEFAULT_CONFIG;
}

function saveConfig(cfg: DashboardConfig) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch { /* ignore */ }
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useDashboardConfig(enabled: boolean) {
  const [config, setConfigState] = useState<DashboardConfig>(
    enabled ? readConfig : () => DEFAULT_CONFIG,
  );

  const update = useCallback(
    <K extends keyof DashboardConfig>(key: K, value: DashboardConfig[K]) => {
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
    saveConfig(DEFAULT_CONFIG);
    setConfigState(DEFAULT_CONFIG);
  }, [enabled]);

  return { config, update, reset };
}

// ─── Panel ────────────────────────────────────────────────────────────────────

interface Props {
  config:  DashboardConfig;
  update:  <K extends keyof DashboardConfig>(key: K, value: DashboardConfig[K]) => void;
  reset:   () => void;
}

export function DashboardTweaksPanel({ config, update, reset }: Props) {
  const { theme, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={styles.panel} role="complementary" aria-label="Dashboard dev tweaks">
      <div className={styles.header}>
        <span className={styles.devBadge}>
          <span className={styles.devDot} />
          Tweaks
        </span>
        <button
          className={styles.collapseBtn}
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand panel" : "Collapse panel"}
        >
          {collapsed ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
      </div>

      {!collapsed && (
        <div className={styles.body}>
          {/* Visual style */}
          <span className={styles.section}>Visual</span>

          <div className={styles.row}>
            <span className={styles.label}>Skin</span>
            <div className={styles.chips}>
              {(["premium", "clean"] as DashboardSkin[]).map((s) => (
                <button
                  key={s}
                  className={`${styles.chip} ${config.skin === s ? styles.active : ""}`}
                  onClick={() => update("skin", s)}
                >
                  {s === "premium" ? "Premium" : "Clean"}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Modo</span>
            <div className={styles.chips}>
              <button
                className={`${styles.chip} ${theme === "dark" ? styles.active : ""}`}
                onClick={() => theme !== "dark" && toggleTheme()}
              >
                Oscuro
              </button>
              <button
                className={`${styles.chip} ${theme === "light" ? styles.active : ""}`}
                onClick={() => theme !== "light" && toggleTheme()}
              >
                Claro
              </button>
            </div>
          </div>

          {/* Accent */}
          <span className={styles.section}>Acento</span>

          <div className={styles.row}>
            <span className={styles.label}>Color</span>
            <div className={styles.swatches}>
              {ACCENT_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  className={`${styles.swatch} ${config.accent === value ? styles.active : ""}`}
                  style={{ background: value }}
                  title={label}
                  aria-label={label}
                  onClick={() => update("accent", value)}
                />
              ))}
            </div>
          </div>

          {/* Ambient (only relevant for premium skin) */}
          {config.skin === "premium" && (
            <>
              <span className={styles.section}>Ambiente</span>

              <div className={styles.toggleRow}>
                <span className={styles.label}>Partículas</span>
                <button
                  className={styles.toggle}
                  data-on={config.particles ? "1" : "0"}
                  onClick={() => update("particles", !config.particles)}
                  role="switch"
                  aria-checked={config.particles}
                  aria-label="Toggle particles"
                >
                  <i />
                </button>
              </div>

              <div className={styles.row}>
                <div className={styles.sliderRow}>
                  <span className={styles.label}>Glow</span>
                  <span className={styles.sliderVal}>{config.glowIntensity}%</span>
                </div>
                <input
                  type="range"
                  className={styles.slider}
                  min={0}
                  max={100}
                  value={config.glowIntensity}
                  onChange={(e) => update("glowIntensity", Number(e.target.value))}
                />
              </div>
            </>
          )}

          <button className={styles.resetBtn} onClick={reset}>
            Resetear
          </button>
        </div>
      )}
    </div>
  );
}
