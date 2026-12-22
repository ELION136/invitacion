import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  // Official invitation URL confirmed by the couple. Keep sharing links
  // consistent even when the repository is deployed to another Vercel project.
  const domain = env.VITE_SITE_URL || 'https://invitacion-gamma-ten.vercel.app'
  const origin = new URL(/^https?:\/\//i.test(domain) ? domain : `https://${domain}`).origin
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
