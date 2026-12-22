import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('preload-helper') || id.includes('commonjsHelpers')) {
            return 'vendor'
          }
          if (!id.includes('node_modules')) return undefined
          if (
            id.includes('/three/') ||
            id.includes('\\three\\') ||
            id.includes('@react-three') ||
            id.includes('three-stdlib')
          ) {
            return 'three'
          }
          if (id.includes('framer-motion')) {
            return 'motion'
          }
          if (
            id.includes('/react/') ||
            id.includes('\\react\\') ||
            id.includes('react-dom') ||
            id.includes('scheduler') ||
            id.includes('prop-types')
          ) {
            return 'vendor'
          }
          return undefined
        },
      },
    },
  },
})
