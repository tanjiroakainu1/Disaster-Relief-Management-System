import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  server: {
    proxy: {
      '/api/chat': {
        target: 'http://localhost',
        changeOrigin: true,
        rewrite: () => '/system11/xampp/api/chat.php',
      },
    },
  },
});
