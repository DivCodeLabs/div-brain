/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENABLE_LANDING_PREVIEW: string;
  readonly VITE_ENABLE_DASHBOARD_TWEAKS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
