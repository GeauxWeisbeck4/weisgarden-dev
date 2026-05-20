import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import alpinejs from '@astrojs/alpinejs';

export default defineConfig({
  output: 'static',
  integrations: [
    tailwind(),
    alpinejs({ entrypoint: '/src/entrypoint' }),
  ],
});
