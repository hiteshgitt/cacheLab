import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/cacheLab/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        shop: resolve(__dirname, 'shop/index.html'),
        product: resolve(__dirname, 'shop/product.html'),
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
});
