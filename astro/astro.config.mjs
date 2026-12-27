import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://trycay.com',
  integrations: [tailwind(), sitemap({ filter: (url) => !['/admin', '/admin/'].includes(new URL(url).pathname) })],
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    }
  },
  compressHTML: true,
  build: {
    format: 'directory',
    assets: '_assets',
    inlineStylesheets: 'always'
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          assetFileNames: 'assets/[hash][extname]'
        }
      },
      cssCodeSplit: true,
      minify: 'esbuild'
    }
  }
});
