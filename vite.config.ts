/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages serves the site from /pixeta/. Set PIXETA_BASE=/ when the
// custom domain (pixeta.space) is switched on.
export default defineConfig({
  base: process.env.PIXETA_BASE ?? '/pixeta/',
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
