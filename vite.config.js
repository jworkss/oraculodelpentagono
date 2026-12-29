import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base './' permite desplegar tanto en dominio propio como en GitHub Pages (/repo-name/)
export default defineConfig({
  plugins: [react()],
  base: './',
});
