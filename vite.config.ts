import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// base: './' makes asset paths relative, so the same build works on
// GitHub Pages (https://<user>.github.io/DJ-Training/) and locally.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
