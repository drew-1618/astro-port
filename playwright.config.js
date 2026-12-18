import { defineConfig } from '@playwright/test';

// Runs against the production build, so run `npm run build` first.
export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  use: {
    baseURL: 'http://127.0.0.1:4179/astro-port/',
    // Software WebGL, so the starmap also runs on machines with no GPU.
    launchOptions: { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
  },
  webServer: {
    command: 'npx vite preview --host 127.0.0.1 --port 4179 --strictPort',
    url: 'http://127.0.0.1:4179/astro-port/',
  },
});
