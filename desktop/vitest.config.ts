// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  root: resolve(import.meta.dirname),
  test: {
    include: ['tests/**/*.test.ts']
  }
});
