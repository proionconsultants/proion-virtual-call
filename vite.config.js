import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/proion-virtual-call/',
  plugins: [react()],
});
