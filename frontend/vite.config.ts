import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { aliases } from './config/aliases'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/src/components/workspace/**'],
    },
  },
  resolve: {
    alias: Object.entries(aliases).map(([key, value]) => ({
      find: key,
      replacement: value,
    })),
  },
})
