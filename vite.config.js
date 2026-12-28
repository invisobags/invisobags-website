import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `--mode embed` makes a build that runs from any folder (used for the shareable preview).
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  base: mode === 'embed' ? './' : '/',
  build: { outDir: mode === 'embed' ? 'dist-embed' : 'dist' },
}))
