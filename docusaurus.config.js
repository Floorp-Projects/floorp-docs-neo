// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { themes as prismThemes } from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const siteDir = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Floorp Docs',
  tagline: 'Documentation for the Floorp Browser',
  favicon: 'img/favicon.png',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://docs.floorp.app',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'Floorp-Projects', // Usually your GitHub org/user name.
  projectName: 'floorp-docs-neo', // Usually your repo name.

  onBrokenLinks: 'throw',

  plugins: [
    [
      'docusaurus-plugin-module-alias',
      {
        alias: {
          '@Components': path.resolve(siteDir, 'src/components/MarkdownComponents'),
          '@img': path.resolve(siteDir, 'static/img'),
        },
      },
    ],
    [
      'docusaurus-lunr-search',
      {
        languages: ['en', 'ru', 'ja']
      }
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            to: '/docs/features/workspaces',
            from: [
              '/docs/features/how-to-use-workspaces',
              '/docs/issue-tracker/workspaces-tabs-reset',
            ],
          },
          {
            to: '/docs/features/webapps',
            from: '/docs/features/how-to-use-pwa',
          },
          {
            to: '/docs/features/mouse-gestures',
            from: [
              '/docs/features/how-to-use-gesture',
              '/docs/features/gesture',
            ],
          },
          {
            to: '/docs/features/interface-and-themes',
            from: '/docs/features/design-customization',
          },
          {
            to: '/docs/features/tab-bar-layout',
            from: [
              '/docs/features/about-vertical-tab-bar',
              '/docs/features/tab-bar-customization',
            ],
          },
          {
            to: '/docs/features/shortcuts-and-palette',
            from: '/docs/features/shortcuts',
          },
          {
            to: '/docs/features/hide-screen-display',
            from: '/docs/features/share-and-zen-modes',
          },
          {
            to: '/docs/contributing/floorp-docs',
            from: '/docs/other/contributing',
          },
          {
            to: '/docs/contributing/floorp',
            from: '/docs/other/join',
          },
          {
            to: '/docs/issue-tracker',
            from: [
              '/docs/issue-tracker/extension-installation',
              '/docs/issue-tracker/ua',
            ],
          },
        ],
      },
    ],
  ],

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['ja', 'en', 'ru'],
    path: 'i18n',
    localeConfigs: {
      ja: {
        label: "日本語",
      },
      en: {
        label: "English",
      },
      ru: {
        label: "Русский",
      }
    }
  },

  // Redirect visitors to their browser's locale (ja/ru) on first visit per
  // session. Loaded synchronously so the redirect happens before render.
  scripts: [
    {
      src: '/js/redirect.js',
      async: false,
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/Floorp-Projects/floorp-docs-neo/tree/dev/',
          editLocalizedFiles: true,
          showLastUpdateTime: true,
          showLastUpdateAuthor: true
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        }
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      // image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Floorp Docs',
        logo: {
          alt: 'Floorp Logo',
          src: 'img/favicon.png',
        },
        items: [
          {
            href: 'https://discord.floorp.app',
            position: 'right',
            className: "fa-brands fa-discord",
            alt: 'Discord'
          },
          {
            href: 'https://github.com/Floorp-Projects/floorp-docs-neo',
            position: 'right',
            className: "fa-brands fa-github",
            alt: 'Github'
          },
          {
            type: "localeDropdown", position: "right", queryString: '?persistLocale=false',
          },
          {
            type: "search", position: "right",
          }
        ],
      },
      // footer: {
      //   style: 'dark',
      //   links: [
      //       {
      //         label: 'Discord',
      //         href: 'https://discord.floorp.app',
      //         image: 'img/favicon.png',
      //       },
      //       {
      //       label: 'X',
      //           href: 'https://x.com/floorp_browser',
      //       },
      //   ],
      //   copyright: `Copyright © ${new Date().getFullYear()} Ablaze. Built with Docusaurus.`,
      // },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      mermaid: {
        theme: { light: 'neutral', dark: 'dark' },
        options: {
          gantt: {
            fontSize: 27.5,
            taskFontSize: 27.5,
            sectionFontSize: 27.5,
            taskMargin: 20,
            gridLineStartPadding: 400,
            leftPadding: 200,
            topPadding: 80,
            rightPadding: 120,
            bottomPadding: 80,
            barHeight: 100,
          },
        },
      },
    }),

  markdown: {
    mermaid: true,
    hooks: { 
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    }
  },

  themes: [
    '@docusaurus/theme-mermaid',
  ],
};

export default config;
