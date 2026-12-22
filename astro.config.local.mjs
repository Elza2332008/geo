import { defineConfig } from 'astro/config';

// Локальная сборка для XAMPP: http://localhost/geologiya/
export default defineConfig({
  site: 'http://localhost/geologiya',
  base: '/geologiya/',
  outDir: './dist-local',
  output: 'static',
  build: {
    format: 'directory',
  },
  trailingSlash: 'always',
});
