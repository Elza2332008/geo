import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://geologiya-ekb.ru',
  output: 'static',
  build: {
    format: 'directory',
  },
  trailingSlash: 'always',
});
