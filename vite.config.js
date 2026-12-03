import { defineConfig } from 'vite';
import pugPlugin from 'vite-plugin-pug';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/landing-bose/' : '/',
  plugins: [pugPlugin()],
  build: {
    cssMinify: true,
    sourcemap: false,
  },
});
