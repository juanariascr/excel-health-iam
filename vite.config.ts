import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Add this line, keeping the forward slashes!
  base: '/excel-health-iam/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})