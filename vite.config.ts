import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => ({
  // Served from https://rbsteiner.github.io/dados/
  base: '/dados/',
  // Lets the dev-only screenshot container reach the dev server by its compose service name.
  server: {
    allowedHosts: ['devserver'],
    // File change events don't reliably cross the Colima file share, so poll instead.
    watch: { usePolling: true, interval: 300 },
    // Compose runs the dev server with --host; also check the allow list before plugin load hooks.
    fs: { strict: 'extended' },
  },
  test: {
    // `npm run simulate` runs the slow balance simulations instead of the tests.
    include: mode === 'simulate' ? ['src/**/*.sim.ts'] : ['src/**/*.test.ts'],
  },
}));
