/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 3000 },
  preview: { port: 3000 },
  test: {
    restoreMocks: true,
    projects: [
      // O site: jsdom + Testing Library.
      { extends: true, test: { name: 'site', include: ['src/**/*.test.{ts,tsx}'], environment: 'jsdom', setupFiles: ['./src/test/setup.ts'] } },
      // A sincronização (scripts/sync): Node puro, sem DOM.
      { extends: true, test: { name: 'sync', include: ['scripts/**/*.test.ts'], environment: 'node' } },
    ],
  },
})
