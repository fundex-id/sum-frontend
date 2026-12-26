# syntax=docker/dockerfile:1

# ============================
# Stage 1: Build
# ============================
FROM node:22-bookworm-slim AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Tidak ada ARG/ENV VITE_* di sini: konfigurasi disuntik saat runtime
# lewat /env-config.js (lihat runtime-config.sh), jadi image ini
# bisa dipakai untuk stage maupun prod.
# RUN npm run build
RUN npx vite build

# ============================
# Stage 2: Production (nginx non-root, port 8080)
# ============================
FROM nginxinc/nginx-unprivileged:1.27-alpine AS production

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

# Dijalankan otomatis oleh entrypoint nginx sebelum nginx start
COPY --chmod=0755 docker/runtime-config.sh /docker-entrypoint.d/40-env-config.sh

EXPOSE 8080