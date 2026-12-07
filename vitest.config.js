import { defineConfig } from 'vitest/config'

// Only this package's tests: the templates carry tests of their own, for the apps they become
export default defineConfig({ test: { include: ['test/**/*.test.js'] } })
