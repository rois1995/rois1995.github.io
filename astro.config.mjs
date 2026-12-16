import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rois1995.github.io',
  output: 'static',
  vite: {
    server: {
      allowedHosts: process.env.FREECODE_PREVIEW_HOST ? [process.env.FREECODE_PREVIEW_HOST] : [],
    },
  },
});
