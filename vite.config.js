import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change '/retailer-app/' to match your GitHub repo name
export default defineConfig({
  plugins: [react()],
  base: '/retailer-app/',
})
