import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';


// defineConfig に関数を渡す
export default defineConfig(({ mode }) => {
  return {
    plugins: [react(), tailwindcss()],
    base: mode === 'production' ? '/ec/' : '/',
    build: {
      outDir: 'dist',
    },
  };
});
