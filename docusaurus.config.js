// @ts-check
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// Code highlighting colors: the GitHub theme, with the colors that fail the
// WCAG 2.1 AA contrast ratio (4.5:1) on the code block background darkened.
const ACCESSIBLE_COLORS = {
  '#36acaa': '#0e6b6b', // JSON property names
  '#e3116c': '#b5104f', // strings
  '#d73a49': '#b31d28', // keywords and function names
  '#999988': '#5c6670', // comments
  '#00a4db': '#0757b5', // numbers, booleans, and operators
};

const codeTheme = {
  ...prismThemes.github,
  styles: prismThemes.github.styles.map((entry) => ({
    ...entry,
    style: {
      ...entry.style,
      ...(entry.style.color && ACCESSIBLE_COLORS[entry.style.color.toLowerCase()]
        ? {color: ACCESSIBLE_COLORS[entry.style.color.toLowerCase()]}
        : {}),
    },
  })),
};

// Order of the generated API reference pages in the sidebar (by doc ID).
// Without this, the sidebar would list them alphabetically.
const API_REFERENCE_ORDER = [
  'api-docs/cat-shelter-api/reference/cat-shelter-api',
  'api-docs/cat-shelter-api/reference/list-cats',
  'api-docs/cat-shelter-api/reference/get-cat',
  'api-docs/cat-shelter-api/reference/add-cat',
  'api-docs/cat-shelter-api/reference/remove-cat',
];

// Finds the generated "reference" folder in the sidebar, renames it, and puts
// its pages in the order above. Every other sidebar item is left as it is.
function organizeApiReference(items) {
  return items.map((item) => {
    if (item.type !== 'category') return item;
    const isApiReference = item.items.some(
      (child) => child.type === 'doc' && API_REFERENCE_ORDER.includes(child.id),
    );
    if (!isApiReference) {
      return {...item, items: organizeApiReference(item.items)};
    }
    const rank = (child) => {
      const index = API_REFERENCE_ORDER.indexOf(child.id);
      return index === -1 ? API_REFERENCE_ORDER.length : index;
    };
    return {
      ...item,
      label: 'Cat shelter API: reference',
      items: [...item.items].sort((a, b) => rank(a) - rank(b)),
    };
  });
}

// The Help center is its own docs section (/help), so it has no page in
// /docs. This adds an "Online help" link to the Portfolio sidebar, just
// before Marketing collateral, so it also shows as a card on the Portfolio
// landing page. Every other item is still generated from the /docs folder.
const ONLINE_HELP_CARD = {
  type: 'link',
  label: 'Online help',
  href: '/help',
  customProps: {icon: 'circle-help'},
  description:
    'Browse help articles about this website, or search the whole site. ' +
    'The articles are written so that searches and AI answer tools find them.',
};

function addOnlineHelpCard(items) {
  const index = items.findIndex(
    (item) => item.type === 'doc' && item.id === 'marketing-collateral',
  );
  if (index === -1) return [...items, ONLINE_HELP_CARD];
  return [...items.slice(0, index), ONLINE_HELP_CARD, ...items.slice(index)];
}

// Cloudflare Web Analytics counts page views on the live site. The domain's
// DNS isn't proxied through Cloudflare, so Cloudflare can't add its script on
// its own; this adds it to every page. The token isn't a secret: it's in every
// page's HTML. The script is added only when ENABLE_ANALYTICS is 'true', which
// the deploy workflow sets. Local builds and the accessibility check leave it
// out, so they don't count as visits. scripts/check-analytics.mjs checks it.
const CLOUDFLARE_ANALYTICS_TOKEN = '597cb6fb9d6e4d4cba01cf54d1288238';
const analyticsScripts =
  process.env.ENABLE_ANALYTICS === 'true'
    ? [
        {
          src: 'https://static.cloudflareinsights.com/beacon.min.js',
          type: 'module',
          'data-cf-beacon': JSON.stringify({token: CLOUDFLARE_ANALYTICS_TOKEN}),
        },
      ]
    : [];

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Barbara Morach Portfolio',
  tagline:
    'Senior Technical Writer | Product Enablement Content | Knowledge Base Manager',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  // GitHub Pages site served from the custom domain https://barbaramorach.me/
  // (the domain's DNS is managed in Cloudflare; static/CNAME tells GitHub Pages the domain).
  url: 'https://barbaramorach.me',
  baseUrl: '/',
  organizationName: 'zombiebadger0-CT',
  projectName: 'Barbara_Portfolio',

  onBrokenLinks: 'throw',

  scripts: analyticsScripts,

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        // The Portfolio section lives in /docs and is served at /portfolio.
        docs: {
          path: 'docs',
          routeBasePath: 'portfolio',
          sidebarPath: './sidebars.js',
          // ApiItem shows API reference pages (generated from the OpenAPI file)
          // with a "Send API Request" panel. Other pages look the same as before.
          docItemComponent: '@theme/ApiItem',
          async sidebarItemsGenerator({defaultSidebarItemsGenerator, ...args}) {
            const items = organizeApiReference(
              await defaultSidebarItemsGenerator(args),
            );
            // Only the top level of the Portfolio sidebar gets the card.
            return args.item.dirName === '.' ? addOnlineHelpCard(items) : items;
          },
        },
        blog: {
          showReadingTime: true,
          blogSidebarTitle: 'Recent posts',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        // The referral pages (/hi and /hello) copy the home page so analytics
        // can tell which link a visitor used. Keep them out of the sitemap so
        // search engines don't treat them as separate pages.
        sitemap: {
          ignorePatterns: ['/hi', '/hi/', '/hello', '/hello/'],
        },
      }),
    ],
  ],

  themes: [
    // Styles and components for the API reference pages.
    'docusaurus-theme-openapi-docs',
    [
      // Site search. The search index is built with the site (`npm run build`),
      // so search works on GitHub Pages without an outside service. It doesn't
      // work with `npm start`; use `npm run build` and then `npm run serve`.
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        // Search every docs section (Portfolio, CV, and Help), the blog, and
        // pages such as About. Each route base path pairs with the folder in docsDir.
        docsRouteBasePath: ['portfolio', 'cv', 'help'],
        docsDir: ['docs', 'cv', 'help'],
        indexBlog: true,
        indexPages: true,
        // Leave the Help center's navigation pages out of search results, so a
        // search finds the articles that answer the question, not pages
        // that only point to them:
        // - help: the Help center home page. Its example article repeats
        //   that article's keywords.
        // - help/search: the search page. It lists every suggested search
        //   term, so it would otherwise come first in the results for each one.
        // - help/view-samples and help/about: the topic pages. They list
        //   their articles' titles and summaries.
        // Help articles are still searched. The plugin leaves its own results
        // page (/search) out on its own.
        // - hi and hello: the referral pages. They copy the home page, which
        //   is already searched.
        ignoreFiles: [
          'help',
          'help/search',
          'help/view-samples',
          'help/about',
          'hi',
          'hello',
        ],
        // Give the index file a new name on each build, so visitors never
        // get an old, cached index.
        hashed: true,
        // Highlight the search words on the page a visitor opens from the results.
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
      }),
    ],
  ],

  plugins: [
    [
      // Turns api/openapi.yaml into the API reference pages in
      // docs/api-docs/cat-shelter-api/reference. The pages are generated before every build
      // and aren't committed. To change them, edit api/openapi.yaml.
      'docusaurus-plugin-openapi-docs',
      {
        id: 'openapi',
        docsPluginId: 'classic',
        config: {
          catShelter: {
            specPath: 'api/openapi.yaml',
            outputDir: 'docs/api-docs/cat-shelter-api/reference',
            sidebarOptions: {groupPathsBy: 'tag'},
          },
        },
      },
    ],
    [
      // The CV section is a second docs section, so it gets its own
      // left sidebar and Previous/Next buttons, like the Portfolio.
      '@docusaurus/plugin-content-docs',
      {
        id: 'cv',
        path: 'cv',
        routeBasePath: 'cv',
        sidebarPath: './sidebarsCV.js',
      },
    ],
    [
      // The Help center is a third docs section at /help, with its own
      // sidebar. Its landing page has a search box and suggested searches.
      '@docusaurus/plugin-content-docs',
      {
        id: 'help',
        path: 'help',
        routeBasePath: 'help',
        sidebarPath: './sidebarsHelp.js',
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Link-preview image (social card) shown when the site is shared on
      // LinkedIn, Slack, and other apps. 1200 x 630 pixels.
      image: 'img/social-card.png',

      // Charcoal, slate, and acid-green theme: light mode only.
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      navbar: {
        style: 'dark',
        title: 'Barbara Morach Home',
        logo: {
          alt: 'Barbara Morach cat logo',
          src: 'img/favicon.png',
        },
        items: [
          {to: '/about', label: 'About', position: 'right'},
          {
            type: 'docSidebar',
            docsPluginId: 'cv',
            sidebarId: 'cvSidebar',
            label: 'CV',
            position: 'right',
          },
          {
            type: 'docSidebar',
            sidebarId: 'portfolioSidebar',
            label: 'Portfolio',
            position: 'right',
          },
          {to: '/blog', label: 'Blog', position: 'right'},
          {
            type: 'docSidebar',
            docsPluginId: 'help',
            sidebarId: 'helpSidebar',
            label: 'Help',
            position: 'right',
          },
          {
            href: 'https://github.com/zombiebadger0-CT/Barbara_Portfolio',
            label: 'GitHub Repo',
            position: 'right',
            className: 'github-repo-link',
            'data-tooltip':
              "Tour the GitHub repository for this webpage's code and content.",
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Site',
            items: [
              {label: 'About', to: '/about'},
              {label: 'CV', to: '/cv'},
              {label: 'Portfolio', to: '/portfolio'},
              {label: 'Blog', to: '/blog'},
              {label: 'Help', to: '/help'},
              {label: 'Privacy', to: '/privacy'},
            ],
          },
          {
            title: 'Connect',
            items: [
              {label: 'LinkedIn', href: 'https://www.linkedin.com/in/barbaramorach'},
              {
                label: 'GitHub Repo',
                href: 'https://github.com/zombiebadger0-CT/Barbara_Portfolio',
                className: 'github-repo-link',
                'data-tooltip':
                  "Tour the GitHub repository for this webpage's code and content.",
              },
            ],
          },
        ],
        copyright: `© 2026 Barbara Morach. All rights reserved.`,
      },
      // Code sample tabs on the API reference pages. curl comes first because
      // the tutorial uses it.
      languageTabs: [
        {highlight: 'bash', language: 'curl', logoClass: 'curl'},
        {highlight: 'python', language: 'python', logoClass: 'python'},
        {highlight: 'javascript', language: 'nodejs', logoClass: 'nodejs'},
      ],
      prism: {
        theme: codeTheme,
      },
    }),
};

export default config;
