// @ts-check
import { defineConfig, fontProviders } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import svelte from '@astrojs/svelte'

export default defineConfig({
  site: 'https://serafimgavrilov.com',
  integrations: [svelte(), sitemap({ filter: (page) => !page.includes('/test') })],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Geist',
      cssVariable: '--font-sans',
      weights: [400, 600],
      styles: ['normal'],
      display: 'optional',
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Geist Mono',
      cssVariable: '--font-mono',
      weights: [400],
      styles: ['normal'],
      display: 'optional',
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],
})
