import { defineConfig } from 'vite'
// @ts-ignore
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      // @ts-ignore
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv', '**/*.xlsx', '**/*.pdf'],

  server: {
    allowedHosts: [
      'bolt-packs-lobby-setup.trycloudflare.com',
      'memphis-chemistry-procedures-sample.trycloudflare.com',
      'declare-mic-vacation-compression.trycloudflare.com'
    ],
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
})
