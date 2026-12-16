import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { test: /node_modules[\\/](react|react-dom|react-router|react-router-dom)[\\/]/, name: 'vendor' },
            { test: /node_modules[\\/](three|three-stdlib|@react-three|maath)[\\/]/, name: 'three' },
            { test: /node_modules[\\/]framer-motion[\\/]/, name: 'motion' },
          ],
        },
      },
    },
  },
})
