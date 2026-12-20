// Tipe untuk konfigurasi runtime yang disuntik lewat /env-config.js
export { };

declare global {
    interface Window {
        __ENV__?: Partial<
            Record<
                | 'VITE_API_BASE_URL'
                | 'VITE_S3_STORAGE_BASE_URL'
                | 'VITE_STORAGE_ACCESS_TOKEN_KEY'
                | 'VITE_STORAGE_REFRESH_TOKEN_KEY'
                | 'VITE_STORAGE_CURRENT_USER_KEY',
                string
            >
        >;
    }
}