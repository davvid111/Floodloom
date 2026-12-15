import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured for pure static SPA output (`dist/`) on Cloudflare Pages & custom `.us` domains
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    emptyOutDir: true,
  },
});
