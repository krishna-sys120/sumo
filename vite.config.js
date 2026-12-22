import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SUMO_BASE is set to /sumo/ when building for GitHub Pages.
const base = process.env.SUMO_BASE || '/'

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
})
