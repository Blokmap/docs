import footnote from 'markdown-it-footnote';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitepress';

const logo = `data:image/svg+xml;base64,${readFileSync(new URL('../assets/logo.svg', import.meta.url)).toString('base64')}`;

export const shared = defineConfig({
    title: 'Blokmap',
    base: '/',
    head: [['link', { rel: 'icon', type: 'image/svg+xml', href: logo }]],

    markdown: {
        config: (md) => {
            md.use(footnote);
        },
    },

    vite: {
        resolve: {
            alias: {
                // `@/...` resolves to the docs source root, e.g. `@/assets/logo.svg`.
                '@': fileURLToPath(new URL('..', import.meta.url)),
            },
        },
        server: {
            allowedHosts: ['.dev.blokmap.io'],
        },
    },

    themeConfig: {
        logo,

        socialLinks: [
            {
                icon: 'github',
                link: 'https://github.com/blokmap',
            },
        ],
    },
});
