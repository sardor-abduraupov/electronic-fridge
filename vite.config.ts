import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Base path for GitHub Pages. Update the repo name if you use a different one.
  base: '/electronic-fridge/',
  plugins: [react()],
  server: {
    host: true, // Needed for network access (e.g. 192.168.x.x)
    port: 3001,
    // Proxy requests starting with /jsonblob to https://jsonblob.com to avoid CORS in dev
    proxy: {
      '/jsonblob': {
        target: 'https://jsonblob.com',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/jsonblob/, '/api/jsonBlob')
      }
    }
  },
});