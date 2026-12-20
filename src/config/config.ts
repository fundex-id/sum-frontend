// src/config/config.ts
//
// Sumber tunggal konfigurasi environment.
// - Production (container): nilai dibaca dari window.__ENV__ yang dibuat
//   saat container start (lihat runtime-config.sh).
// - Development (npm run dev): fallback ke .env milik Vite.
//   Blok DEV di bawah dibuang otomatis dari bundle production.

type EnvKey =
  | 'VITE_API_BASE_URL'
  | 'VITE_S3_STORAGE_BASE_URL'
  | 'VITE_STORAGE_ACCESS_TOKEN_KEY'
  | 'VITE_STORAGE_REFRESH_TOKEN_KEY'
  | 'VITE_STORAGE_CURRENT_USER_KEY';

const devEnv: Partial<Record<EnvKey, string>> = import.meta.env.DEV
  ? {
    VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
    VITE_S3_STORAGE_BASE_URL: import.meta.env.VITE_S3_STORAGE_BASE_URL,
    VITE_STORAGE_ACCESS_TOKEN_KEY: import.meta.env.VITE_STORAGE_ACCESS_TOKEN_KEY,
    VITE_STORAGE_REFRESH_TOKEN_KEY: import.meta.env.VITE_STORAGE_REFRESH_TOKEN_KEY,
    VITE_STORAGE_CURRENT_USER_KEY: import.meta.env.VITE_STORAGE_CURRENT_USER_KEY,
  }
  : {};

const runtimeEnv = (typeof window !== 'undefined' && window.__ENV__) || {};

function requireEnv(key: EnvKey): string {
  const value = (runtimeEnv[key] || devEnv[key] || '').trim();
  if (!value) {
    throw new Error(`[config] Environment variable ${key} belum diisi`);
  }
  return value;
}

export const CONFIG = {
  baseUrl: requireEnv('VITE_API_BASE_URL'),
  s3BaseUrl: requireEnv('VITE_S3_STORAGE_BASE_URL'),
  storageKeys: {
    accessToken: requireEnv('VITE_STORAGE_ACCESS_TOKEN_KEY'),
    refreshToken: requireEnv('VITE_STORAGE_REFRESH_TOKEN_KEY'),
    currentUser: requireEnv('VITE_STORAGE_CURRENT_USER_KEY'),
  },
} as const;