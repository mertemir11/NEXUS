import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// NEXUS runs locally only. The dev server is bound to localhost and is not exposed to your network.
export default defineConfig({
  plugins: [react()],
  // Keep Rust compiler messages visible in the terminal when run through `tauri dev`.
  clearScreen: false,
  server: {
    host: 'localhost',
    port: 5173,
    // Tauri loads exactly http://localhost:5173 in dev, so the port must not silently change.
    strictPort: true,
  },
  preview: {
    host: 'localhost',
    port: 4173,
  },
})
