import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// Local preview only. The course builds app/ itself, with its own settings.
export default defineConfig(({command}) => ({
  base: command === 'build' ? '/pai-final-project/' : '/',
  plugins: [react()],
}));
