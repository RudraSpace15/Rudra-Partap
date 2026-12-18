import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const HTML_PAGES = {
  main: path.resolve(__dirname, 'index.html'),
  about: path.resolve(__dirname, 'about.html'),
  skills: path.resolve(__dirname, 'skills.html'),
  projects: path.resolve(__dirname, 'projects.html'),
  experience: path.resolve(__dirname, 'experience.html'),
  certifications: path.resolve(__dirname, 'certifications.html'),
  education: path.resolve(__dirname, 'education.html'),
  achievements: path.resolve(__dirname, 'achievements.html'),
  contact: path.resolve(__dirname, 'contact.html'),
};

export default defineConfig(() => {
  return {
    base: './',
    build: {
      rollupOptions: {
        input: HTML_PAGES,
      },
    },
    plugins: [
      // Copies the root assets/ folder (photos, project visuals, resume PDF) into dist/assets/
      // so both VS Code Live Server (serving from root) and production builds resolve
      // ./assets/... paths—including dynamic JS modal previews and PDF downloads.
      {
        name: 'copy-portfolio-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const rootAssets = path.resolve(__dirname, 'assets');
          const distAssets = path.resolve(distDir, 'assets');
          if (fs.existsSync(distDir) && fs.existsSync(rootAssets)) {
            fs.cpSync(rootAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
