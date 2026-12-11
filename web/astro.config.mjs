import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://madebyholo.com',
  vite: {
    plugins: [tailwindcss()],
  },
});

