import { defineConfig } from 'vite'
import react from '@vitejs/Products'

export default defineConfig({
  plugins: [react()],
  base: '/Products/'
})