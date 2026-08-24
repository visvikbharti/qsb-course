// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// For a GitHub Pages *project* site (github.com/<user>/<repo>), set BASE_PATH
// to "/<repo>" in the deploy workflow. For local dev and user-root sites it
// defaults to "/". Internal links in templates go through src/lib/url.ts;
// internal links written in markdown/MDX content are prefixed at build time
// by the rehype plugin below, so content stays clean root-absolute.
const base = process.env.BASE_PATH ?? '/';

function rehypeBaseLinks() {
  const prefix = base.replace(/\/$/, '');
  return (tree) => {
    if (!prefix) return;
    const walk = (node) => {
      if (node.type === 'element' && node.properties) {
        for (const key of ['href', 'src']) {
          const v = node.properties[key];
          if (
            typeof v === 'string' &&
            v.startsWith('/') &&
            !v.startsWith('//') &&
            !v.startsWith(prefix + '/')
          ) {
            node.properties[key] = prefix + v;
          }
        }
      }
      for (const child of node.children ?? []) walk(child);
    };
    walk(tree);
  };
}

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
    rehypePlugins: [rehypeKatex, rehypeBaseLinks],
  },
});
