import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' عشان الموقع يشتغل على GitHub Pages من أي فولدر
export default defineConfig({ base: './', plugins: [react()] });
