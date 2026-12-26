import { defineConfig } from 'vite';

export default defineConfig({
  preview: {
    host: '0.0.0.0',
    allowedHosts: [
      'jobconnect-production-4e7ce03c.up.railway.app'
    ]
  }
});
