import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Production builds are served from GitHub Pages at https://drew-1618.github.io/astro-port/,
// so asset URLs need that prefix (`vite preview` mirrors that). The dev server stays at the root.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/astro-port/' : '/',
  plugins: [react()],
  build: {
    // The 3D scene chunk (three.js) is big, but it is loaded lazily.
    chunkSizeWarningLimit: 1200,
  },
}));
