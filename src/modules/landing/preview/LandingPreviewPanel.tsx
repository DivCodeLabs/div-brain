import { useState } from "react";
import { PREVIEW_CONTROLS } from "./landingPreview.config";
import type { LandingPreviewConfig } from "./landingPreview.types";
import styles from "./LandingPreviewPanel.module.scss";

interface LandingPreviewPanelProps {
  config: LandingPreviewConfig;
  update: <K extends keyof LandingPreviewConfig>(key: K, value: LandingPreviewConfig[K]) => void;
  reset:  () => void;
}

const CollapseIcon = ({ collapsed }: { collapsed: boolean }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    {collapsed ? (
      <path d="M2 6.5L5 3.5L8 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    )}
  </svg>
);

const ResetIcon = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M1.5 5A3.5 3.5 0 1 1 5 8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M1.5 2.5V5H4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function LandingPreviewPanel({ config, update, reset }: LandingPreviewPanelProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`${styles.panel} ${collapsed ? styles.collapsed : ""}`}>
      {/* ── Header ───────────────────────────────────────────────── */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.statusDot} aria-hidden="true" />
          {!collapsed && <span className={styles.title}>Landing Preview</span>}
        </div>

        <button
          type="button"
          className={styles.collapseBtn}
          onClick={() => setCollapsed((v) => !v)}
          aria-label={collapsed ? "Expand preview panel" : "Collapse preview panel"}
        >
          <CollapseIcon collapsed={collapsed} />
        </button>
      </div>

      {/* ── Body ─────────────────────────────────────────────────── */}
      {!collapsed && (
        <div className={styles.body}>
          {PREVIEW_CONTROLS.map((control) => (
            <div key={control.key} className={styles.group}>
              <span className={styles.groupLabel}>{control.label}</span>
              <div className={styles.chips}>
                {control.options.map((opt) => {
                  const isActive = config[control.key] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      className={`${styles.chip} ${isActive ? styles.chipActive : ""}`}
                      title={opt.hint}
                      onClick={() =>
                        update(
                          control.key,
                          opt.value as LandingPreviewConfig[typeof control.key],
                        )
                      }
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* ── Footer ───────────────────────────────────────────── */}
          <div className={styles.footer}>
            <button type="button" className={styles.resetBtn} onClick={reset}>
              <ResetIcon />
              Reset defaults
            </button>
            <span className={styles.envBadge}>DEV</span>
          </div>
        </div>
      )}
    </div>
  );
}
