import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import rehypePrettyCode from 'rehype-pretty-code';
import path from 'path';

interface HastNode {
  type?: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

function getNodeText(node: HastNode): string {
  if (node.type === 'text' && typeof node.value === 'string') return node.value;
  if (!Array.isArray(node.children)) return '';
  return node.children.map(getNodeText).join('');
}

function toSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Custom rehype plugin adding stable, deduplicated heading IDs for TOC & deep links. */
function rehypeHeadingSlug() {
  return (tree: HastNode) => {
    const counts = new Map<string, number>();

    const visit = (node: HastNode) => {
      if (
        node.type === 'element' &&
        node.tagName &&
        /^h[1-6]$/.test(node.tagName)
      ) {
        node.properties ??= {};
        if (!node.properties.id) {
          const base = toSlug(getNodeText(node)) || 'section';
          const prev = counts.get(base) ?? 0;
          counts.set(base, prev + 1);
          node.properties.id = prev === 0 ? base : `${base}-${prev}`;
        }
      }

      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          visit(child);
        }
      }
    };

    visit(tree);
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        mdxExtensions: ['.mdx'],
        mdExtensions: ['.md'],
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeHeadingSlug,
          [
            rehypePrettyCode,
            {
              theme: {
                dark: 'tokyo-night',
                light: 'github-light',
              },
              keepBackground: false,
              bypassInlineCode: true,
              defaultLang: {
                block: 'text',
              },
            },
          ],
        ],
      }),
    },
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve('./src'),
    },
  },
  build: isSsrBuild
    ? undefined
    : {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: 'react-vendor',
                  test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
                  priority: 20,
                },
                {
                  name: 'motion-vendor',
                  test: /node_modules[\\/]framer-motion[\\/]/,
                  priority: 15,
                },
                {
                  name: 'lucide-vendor',
                  test: /node_modules[\\/]lucide-react[\\/]/,
                  priority: 10,
                },
              ],
            },
          },
        },
      },
}));
