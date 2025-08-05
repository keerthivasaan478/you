import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte()],
  build: {
    rollupOptions: {
      input: {
        content: 'src/content/content-standalone.ts',
        popup: 'src/popup/popup.ts'
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]',
        format: 'es'
      }
    },
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2015'
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});
