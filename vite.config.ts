import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  plugins: [sveltekit()],
  resolve: {
    alias: {
      $assets: path.resolve('./assets')
    }
  },
  server: {
    port: 3000
  },
  preview: {
    port: 4173,
    host: true,
    allowedHosts: ['macstudio.com']
  }
});
