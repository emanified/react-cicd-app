import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    // JUnit XML report for Jenkins (published with the `junit` step)
    reporters: ['default', 'junit'],
    outputFile: { junit: './reports/junit.xml' },
  },
})
