import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// base is '/aura/' for the GitHub Pages project site (beablod.github.io/aura),
// and '/' for local dev so the dev server serves at the root.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/aura/' : '/',
  plugins: [react(), tailwindcss()],
}))
