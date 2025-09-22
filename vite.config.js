import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 👇 Use the exact name of your GitHub repo here
export default defineConfig({
  base: '/counselling-for-students/',
  plugins: [react()],
})
