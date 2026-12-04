import { defineConfig } from 'vitepress'
const hostname = 'https://kakobuyspreadsheet-polska.com'
const siteName = "Kakobuy Spreadsheet Polska"
const siteTitle = "Kakobuy Spreadsheet Polska 2027: Poland Shipping & VAT Guide"
const siteDescription = "Independent Kakobuy spreadsheet for buyers in Poland (2027): budget, winter and designer-style shortcuts plus a plain-English guide to shipping, 23% VAT, customs and QC photos."

// Canonical policy: root is "/", every other page has NO trailing slash
// (matches cleanUrls output, sitemap entries and Cloudflare Pages serving).
function pagePath(relativePath) {
  let p = relativePath
  if (p.endsWith('index.md')) p = p.slice(0, -8)
  else if (p.endsWith('.md')) p = p.slice(0, -3)
  if (p.endsWith('/')) p = p.slice(0, -1)
  return p ? '/' + p : '/'
}

export default defineConfig({
  title: siteTitle,
  titleTemplate: false,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: true,
  srcExclude: ['README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#c8102e' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return []
    const url = hostname + pagePath(pageData.relativePath)
    const desc = pageData.frontmatter.description || description || siteDescription
    return [
      ...(pageData.relativePath === 'index.md'
        ? [['meta', { name: 'google-site-verification', content: 'D1XF63rD_BbMoh2AWdIy5BtAxBpdIV5duDBfpVv9usM' }]]
        : []),
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: desc }],
    ]
  },
  themeConfig: {
    logo: { src: '/favicon.png', alt: "Kakobuy Spreadsheet Polska logo" },
    siteTitle: siteName,
    nav: [
      { text: "Home", link: "/" },
      { text: "Poland Shipping", link: "/#poland-shipping" },
      { text: "Budget", link: "https://productsite-8wf.pages.dev/?view=styles&platform=kakobuy&price=under-20&utm_source=kakobuy_polska&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "Winter", link: "https://productsite-8wf.pages.dev/?view=styles&platform=kakobuy&season=winter&utm_source=kakobuy_polska&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "Brands", link: "/#brands" },
      { text: "All Finds", link: "https://productsite-8wf.pages.dev/?view=styles&platform=kakobuy&utm_source=kakobuy_polska&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "Guide", link: "/guide" },
      { text: "Discord", link: "https://discord.gg/jtc399kUQV", target: '_blank', rel: 'nofollow noopener noreferrer' },
      { text: "Privacy", link: "/privacy-policy" }
    ],
    sidebar: false,
    outline: false,
  },
  sitemap: { hostname },
})
