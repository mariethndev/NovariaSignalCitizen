import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget = env.VITE_API_CIBLE || 'http://127.0.0.1:3001'

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },
    plugins: [react()],
    server: {
      fs: {
        // Autorise l'import des images depuis ../assets à la racine du dépôt
        allow: ['..'],
      },
      proxy: {
        // Relaie /api/* vers VITE_API_CIBLE sans intercepter les fichiers locaux Dashboard/api/*.ts
        '/api': {
          target: apiTarget,
          changeOrigin: true,
          bypass(req) {
            if (
              req.url &&
              /^\/api\/[^?]+\.(ts|tsx|js|jsx|mjs|css)(\?|$)/.test(req.url)
            ) {
              return req.url
            }
          },
        },
      },
    },
    // En dev, client.ts appelle /api/... (proxy Vite) ; en build, il utilise VITE_API_CIBLE directement
    ...(command === 'serve'
      ? {
          define: {
            'import.meta.env.VITE_API_CIBLE': JSON.stringify(''),
          },
        }
      : {}),
  }
})
