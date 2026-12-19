import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const serpapiProxy = {
  '/api/serpapi': {
    target: 'https://serpapi.com',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api\/serpapi/, ''),
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: serpapiProxy,
  },
  preview: {
    proxy: serpapiProxy,
  },
})
