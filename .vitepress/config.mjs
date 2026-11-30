import { defineConfig } from 'vitepress'
const hostname = 'https://kakobuyspreadsheet-polska.com'
const siteTitle = "Kakobuy Spreadsheet Polska | Poland Shipping, VAT & Customs Guide + Budget Finds"
const siteDescription = "Independent Kakobuy spreadsheet navigation for buyers in Poland: budget, winter and brand shortcuts plus a plain-English guide to shipping, 23% VAT and customs checks."
export default defineConfig({
  title: siteTitle,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: 'with-subfolders',
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#c8102e' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: siteTitle }],
    ['meta', { property: 'og:description', content: siteDescription }],
    ['meta', { property: 'og:url', content: hostname }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: siteTitle }],
    ['meta', { name: 'twitter:description', content: siteDescription }],
  ],
  themeConfig: {
    logo: '/favicon.png',
    siteTitle: "Kakobuy Spreadsheet Polska",
    nav: [
      { text: "Home", link: "/" },
      { text: "Poland Shipping", link: "/#poland-shipping" },
      { text: "Budget", link: "https://productsite-8wf.pages.dev/?view=styles&platform=kakobuy&price=under-20" },
      { text: "Winter", link: "https://productsite-8wf.pages.dev/?view=styles&platform=kakobuy&season=winter" },
      { text: "Brands", link: "/#brands" },
      { text: "All Finds", link: "https://productsite-8wf.pages.dev/?view=styles&platform=kakobuy" },
      { text: "Privacy", link: "/privacy-policy/" }
    ],
    sidebar: false,
    outline: false,
  },
  sitemap: { hostname },
})
