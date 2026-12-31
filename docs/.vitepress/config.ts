import { pagesFromSidebar, writeAgentDocs } from './llms'

import type { TransformContext } from 'vitepress'

const sidebar = [
  {
    text: 'Introduction',
    items: [
      { text: 'Getting Started', link: '/getting-started' },
      { text: 'Choosing Parts', link: '/choosing-parts' },
      { text: 'Configuration', link: '/config' },
      { text: 'Examples', link: '/examples' },
    ],
  },
  {
    text: 'Components',
    items: [
      { text: 'Carousel', link: '/components/carousel' },
      { text: 'Slide', link: '/components/slide' },
      { text: 'Navigation', link: '/components/navigation' },
      { text: 'Pagination', link: '/components/pagination' },
      { text: 'Thumbnails', link: '/components/thumbnails' },
      { text: 'Autoplay', link: '/components/autoplay' },
      { text: 'Progress', link: '/components/progress' },
      { text: 'Counter', link: '/components/counter' },
    ],
  },
  {
    text: 'Example Designs',
    items: [
      { text: 'Product Cards', link: '/examples/product-cards' },
      { text: 'Hero Banner', link: '/examples/hero-banner' },
      { text: 'Spotlight Gallery', link: '/examples/spotlight-gallery' },
      { text: 'Card Shelves', link: '/examples/card-shelves' },
      { text: 'Scrollbar Cards', link: '/examples/scrollbar-cards' },
      { text: 'Gallery with Thumbnails', link: '/examples/gallery-thumbnails' },
      { text: 'Polaroid Arc', link: '/examples/polaroid-arc' },
      { text: '3D Carousel', link: '/examples/3d-carousel' },
      { text: 'Polaroids on a String', link: '/examples/polaroid-string' },
      { text: 'Viewfinder Flip', link: '/examples/viewfinder-flip' },
      { text: 'Card Deck', link: '/examples/card-deck' },
    ],
  },
  {
    text: 'Example Features',
    items: [
      { text: 'Basic', link: '/examples/basic' },
      { text: 'Wrap Around', link: '/examples/wrap-around' },
      { text: 'Vertical', link: '/examples/vertical' },
      { text: 'Breakpoints', link: '/examples/breakpoints' },
      { text: 'Autoplay', link: '/examples/autoplay' },
      { text: 'Marquee', link: '/examples/marquee' },
      { text: 'Mouse Wheel', link: '/examples/mouse-wheel' },
      { text: 'Native CSS', link: '/examples/native-css' },
      { text: 'Active Classes', link: '/examples/active-classes' },
      { text: 'Custom Navigation', link: '/examples/custom-navigation' },
      { text: 'Synced Carousels', link: '/examples/synced-carousels' },
    ],
  },
  {
    text: 'API',
    items: [
      { text: 'Methods', link: '/api/methods' },
      { text: 'Data', link: '/api/data' },
      { text: 'Events', link: '/api/events' },
    ],
  },
]

const agentPages = new Set(pagesFromSidebar(sidebar).map((page) => `${page.path}.md`))

export default {
  lang: 'en-US',
  title: 'Vue3-carousel',
  description:
    'A highly customizable, lightweight Vue 3 carousel component for your next awesome project.',

  themeConfig: {
    repo: 'ismail9k/vue3-carousel',
    docsRepo: 'ismail9k/vue3-carousel',
    docsDir: 'docs',
    docsBranch: 'master',
    editLinks: true,
    logo: {
      alt: 'Vue3-carousel',
      dark: '/vue3-carousel-logo-dark.svg',
      light: '/vue3-carousel-logo-light.svg',
    },

    nav: [{ text: 'Guide', link: '/getting-started' }],

    socialLinks: [{ icon: 'github', link: 'https://github.com/ismail9k/vue3-carousel' }],
    sidebar,

    search: {
      provider: 'local',
    },

    editLink: {
      pattern: 'https://github.com/ismail9k/vue3-carousel/edit/master/docs/:path',
    },

    carbonAds: {
      code: 'CW7IT23W',
      placement: 'vue3-carouselismail9kcom',
      format: 'cover',
    },

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2023-present Abdelrahman Ismail',
    },
  },

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    // Add social sharing image meta tags
    [
      'meta',
      {
        property: 'og:image',
        content: 'https://vue3-carousel.ismail9k.com/social-image.png',
      },
    ],
    [
      'meta',
      {
        name: 'twitter:image',
        content: 'https://vue3-carousel.ismail9k.com/social-image.png',
      },
    ],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],

    [
      'script',
      {
        async: true,
        src: 'https://www.googletagmanager.com/gtag/js?id=G-37DX3WR4T0',
      },
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-37DX3WR4T0', {
        'cookie_domain': 'vue3-carousel.ismail9k.com'
      });`,
    ],
  ],

  transformHead({ pageData }: TransformContext) {
    if (!agentPages.has(pageData.relativePath)) return
    return [
      [
        'link',
        { rel: 'alternate', type: 'text/markdown', href: `/${pageData.relativePath}` },
      ],
    ]
  },

  buildEnd: writeAgentDocs,
}
