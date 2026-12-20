// vite.config.js
import { defineConfig } from 'vite'

export default defineConfig({
  // If you have an entry point in src/main.js, keep the default.
  // The only thing we really care about here is `base`.

  base: process.env.NODE_ENV === 'production'
    ? '/gridrunner/'          // <-- the folder your site lives in
    : '/',                    // dev server stays at root

  // Optional: keep output where Vite expects it
  build: {
    rollupOptions: { input: ['index.html', 'original.html'] },
    outDir: 'dist',
    assetsDir: 'assets',      // optional – you can leave this as default
  },
})
