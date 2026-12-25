import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Best-Tile-3D-warehouse/',
  plugins: [react(), tailwindcss()],
})
