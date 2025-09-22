import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace with your repo name exactly
export default defineConfig({
  plugins: [react()],
  base: '/counselling-for-students/',
})
