import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: process.env.BLOG_SITE_URL || 'https://fabric0de.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({filter:page=>!/^\/(tags|categories|archives|page2)(\/|$)/.test(new URL(page).pathname)&&!new URL(page).pathname.startsWith('/404')&&!/^\/(?:en\/|ja\/)?(?:lab|admin|read)(\/|$)/.test(new URL(page).pathname)})],
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false } }
});
