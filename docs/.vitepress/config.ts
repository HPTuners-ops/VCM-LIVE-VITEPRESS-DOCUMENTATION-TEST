import { defineConfig } from 'vitepress';

// refer https://vitepress.dev/reference/site-config for details
export default defineConfig({
  lang: 'en-US',
  title: 'HP TUNERS',
  description: 'Vite & Vue powered static site generator.',

  themeConfig: {
    nav: [
      { text: '', link: '/example' },

      // {
      //   text: 'Dropdown Menu',
      //   items: [
      //     { text: 'Item A', link: '/item-1' },
      //     { text: 'Item B', link: '/item-2' },
      //     { text: 'Item C', link: '/item-3' },
      //   ],
      // },

      // ...
    ],

    sidebar: [
      {
        // text: 'Guide',
        items: [
          { text: 'Introduction', link: '/Introduction' },
          { text: 'Getting Started with VCM Live', link: '/Getting Started with VCM LIVE' },
          // ...
        ],
      },
    ],
  },
});
