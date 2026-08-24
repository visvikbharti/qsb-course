// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// For a GitHub Pages *project* site (github.com/<user>/<repo>), set BASE_PATH
// to "/<repo>" in the deploy workflow. For local dev and user-root sites it
// defaults to "/". Internal links go through src/lib/url.ts so both work.
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: 'https://visvikbharti.github.io',
  base,
  trailingSlash: 'ignore',
  integrations: [
    mdx(),
    react(),
    tailwind({ applyBaseStyles: false }),
  ],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
