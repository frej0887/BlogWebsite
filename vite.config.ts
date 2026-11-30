// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // lets sass files write `@use '@styles' as *` from any folder
      '@styles': '/src/styles',
    },
  },
  server: {
    proxy: {
      '/wishes_api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/wishes_api/, ''),
      }
    }
  }
});
