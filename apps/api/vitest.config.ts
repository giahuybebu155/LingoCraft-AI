import { defineConfig } from 'vitest/config';

// `npm test`: test nhanh, không cần Emulator. Test cần Emulator nằm ở test/emulator (vitest.emulator.config.ts).
export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
    exclude: ['test/emulator/**', 'node_modules/**'],
  },
});
