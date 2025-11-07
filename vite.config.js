/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // makes 'expect', 'test', 'describe' globally available
    environment: 'jsdom', // simulates the browser for React components
    setupFiles: './src/setupTests.js', //  points to your setup file
  },
})
