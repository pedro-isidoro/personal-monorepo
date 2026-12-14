/// <reference types="vitest/config" />
import { readdirSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/** Currículos em PDF presentes em public/ (ex.: /Profile.pdf, /Profile-en.pdf); o app usa o do idioma ou cai no pt-BR. */
const resumeFiles = readdirSync(fileURLToPath(new URL('./public', import.meta.url)))
  .filter((name) => /^Profile(-[\w-]+)?\.pdf$/.test(name))
  .map((name) => `/${name}`)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { __RESUME_FILES__: JSON.stringify(resumeFiles) },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 3000 },
  preview: { port: 3000 },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    restoreMocks: true,
  },
})
