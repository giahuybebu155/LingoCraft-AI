import { defineConfig } from 'vitest/config';

// Chạy qua `npm run test:emulator` ở gốc repo (firebase emulators:exec bật Auth + Firestore Emulator).
export default defineConfig({
  test: {
    include: ['test/emulator/**/*.test.ts'],
    fileParallelism: false,
    testTimeout: 20_000,
    hookTimeout: 30_000,
  },
});
