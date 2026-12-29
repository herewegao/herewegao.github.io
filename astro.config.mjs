// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import remarkAttachments from './src/markdown/remark-attachments.mjs';
import remarkNotebook from './src/markdown/remark-notebook.mjs';
import remarkDirectives from './src/markdown/remark-directives.mjs';
import rehypeKatex from 'rehype-katex';
import rehypeBase from './src/utils/rehype-base.mjs';
import attachments from './src/integrations/attachments.mjs';
import { config, isEnabled } from './src/config';
import { t } from './src/i18n';
import { unified } from '@astrojs/markdown-remark';
import { prefixBase } from './src/utils/base-path.mjs';

const base = process.env.BASE_PATH || '/';

// https://astro.build/config
export default defineConfig({
  // GitHub Actions supplies the actual Pages origin and base path.
  site: process.env.SITE_URL || config.site.url,
  base,
  trailingSlash: 'always',
  redirects: Object.fromEntries(Object.entries({
    '/archives/': '/archive/',
    '/archives/2022/': '/archive/#y2022',
    '/archives/2022/10/': '/archive/#m2022-10',
    '/archives/2024/': '/archive/#y2024',
    '/archives/2024/07/': '/archive/#m2024-07',
    '/archives/2024/12/': '/archive/#m2024-12',
    '/categories/': '/tags/',
    '/page/': '/projects/',
    '/friends/': '/about/',
  }).map(([path, target]) => [path, prefixBase(target, base)])),
  compressHTML: true,
  // giscus requests the preview's public CSS/fonts from its own iframe origin.
  vite: { preview: { cors: { origin: 'https://giscus.app' } } },
  integrations: [attachments(), mdx(), sitemap({ filter: (url) => {
    const section = new URL(url).pathname.slice(base.replace(/\/$/, '').length).split('/')[1];
    return section !== 'admin' && section !== '404' &&
      !(section === 'guestbook' && !config.features.guestbook) &&
      !(Object.hasOwn(config.sections, section) && !isEnabled(section));
  } })],
  markdown: {
    processor: unified({
      // Attachments next to the file, notebook flavoured native Markdown, then the :note[] / :::postit … directives (docs/SYNTAX.md).
      remarkPlugins: [remarkMath, remarkDirective, remarkAttachments, [remarkNotebook, { labels: t.md }], [remarkDirectives, { labels: t.md }]],
      rehypePlugins: [rehypeKatex, [rehypeBase, { base }]],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
