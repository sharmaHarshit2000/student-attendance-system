import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // API_URL is only needed for the dev server proxy.
  // In production (docker build & nginx), nginx handles /api proxying at runtime.
  if (command === 'serve' && !env.API_URL) {
    throw new Error('API_URL is required for the dev server — copy client/.env.example to client/.env')
  }

  return {
    plugins: [react()],
    server: {
      host: true,
      port: Number(env.PORT) || 3000,
      proxy: {
        '/api': {
          target: env.API_URL,
          changeOrigin: true,
        },
      },
    },
  }
})
