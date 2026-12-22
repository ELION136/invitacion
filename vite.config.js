import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  // Vercel supplies its production domain during the build. VITE_SITE_URL
  // optionally pins a custom domain, including builds outside Vercel.
  const domain = env.VITE_SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL
  if (env.VERCEL && !domain) {
    throw new Error('Configura VITE_SITE_URL con la URL pública de la invitación o habilita las variables de sistema de Vercel.')
  }
  const origin = domain
    ? new URL(/^https?:\/\//i.test(domain) ? domain : `https://${domain}`).origin
    : 'http://localhost:5173'
  const cover = readFileSync(new URL('./public/portada-oliver-beatriz.png', import.meta.url))
  const width = cover.readUInt32BE(16)
  const height = cover.readUInt32BE(20)
  return {
    base: './',
    plugins: [
      react(),
      {
        name: 'wedding-share-preview',
        transformIndexHtml(html) {
          const escapedOrigin = origin.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
          return html.replaceAll('__SHARE_ORIGIN__', escapedOrigin)
            .replaceAll('__COVER_WIDTH__', String(width))
            .replaceAll('__COVER_HEIGHT__', String(height))
        },
      },
    ],
  }
})
