
import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  preview: {
    host: '0.0.0.0',
    allowedHosts: [
      'jobconnect-production-4e7ce03c.up.railway.app'
    ]
  },

  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        login: resolve(root, 'login.html'),
        register: resolve(root, 'register.html'),
        seekerApplications: resolve(root, 'seeker/applications.html'),
        seekerDashboard: resolve(root, 'seeker/dashboard.html'),
        seekerJobDetails: resolve(root, 'seeker/job-details.html'),
        seekerJobs: resolve(root, 'seeker/jobs.html'),
        seekerProfile: resolve(root, 'seeker/profile.html')
      }
    }
  }
});
