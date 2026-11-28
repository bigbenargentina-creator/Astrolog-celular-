import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' : la app funciona en la raiz o en una subcarpeta (GitHub Pages, APK)
export default defineConfig({ base: './', plugins: [react()] });
