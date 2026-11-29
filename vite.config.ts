/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Для GitHub Pages: VITE_BASE=/имя-репозитория/ (на своём домене не нужен).
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        // Тяжёлые общие библиотеки отдельным чанком: кэшируются между релизами приложения.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/react-router|@remix-run/.test(id)) return 'router';
          if (/i18next/.test(id)) return 'i18n';
          if (/@tanstack/.test(id)) return 'query';
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react';
          return undefined;
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    restoreMocks: true,
  },
});
