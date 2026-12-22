import type { SiteKit } from '@ninjainfosys/site-kit/contract';
import { audiences } from '../data/content';
import fontInter from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
import fontPoppins from '@fontsource/poppins/files/poppins-latin-600-normal.woff2?url';

// Shorter audience names, so the footer column stays on one line each.
const shortNames = { farmers: 'Farmers', farms: 'Large farms', cooperatives: 'Cooperatives', government: 'Government', resellers: 'Resellers' };
const quote = { href: '/contact', label: 'Request a Quote' };

export const kit: SiteKit = {
  blog: {
    label: 'Insights',
    name: 'APEX Insights',
    indexTitle: 'Monkey and crop protection guides',
    description: 'APEX Insights: practical guides on keeping monkeys out of fields, protecting crops and using a solar-powered AI monkey deterrent.',
    rssDescription: 'Notes on using APEX to keep monkeys out of fields.',
    pageDescription: (n, last) => `Older APEX articles on keeping monkeys out of fields, protecting crops and caring for your device. Page ${n} of ${last}.`,
    tagDescription: (label) => `APEX articles on ${label.toLowerCase()}: practical guides to keeping monkeys out of fields and using a solar-powered deterrent.`,
    imageCredit: 'APEX',
  },
  header: {
    homeLabel: 'APEX home',
    logo: { kind: 'lockup', light: '/brand/logo.png', dark: '/brand/logo-white.png', alt: '', width: 644, height: 480 },
    utility: { lead: { href: '/', text: 'Smart Monkey Deterrent System' }, links: [{ href: '/applications#resellers', label: 'Resellers' }, { href: '/contact', label: 'Contact' }] },
    groups: [
      {
        id: 'product', label: 'Product', base: '/features',
        links: [
          { href: '/features', label: 'Features' },
          { href: '/app', label: 'Mobile App' },
          { href: '/#demo', label: 'Try a detection' },
        ],
        feature: { title: 'See one detection, step by step', href: '/#demo', cta: 'Try it' },
      },
      {
        id: 'solutions', label: 'Solutions', base: '/applications',
        links: audiences.map((a) => ({ href: `/applications#${a.id}`, label: a.title })),
        feature: { title: 'Ask about your field', href: '/contact', cta: 'Request a Quote' },
      },
    ],
    plain: [
      { href: '/how-it-works', label: 'How It Works' },
      { href: '/blog', label: 'Insights' },
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
    ],
    action: quote,
    mobileLinks: [{ href: '/app', label: 'Mobile App' }],
    mobileCall: { href: '/how-it-works', label: 'How it works' },
  },
  // Used in the Organization data; the kit's default file does not exist here.
  seo: { logo: '/brand/icon.png' },
  head: { preloadFonts: [fontInter, fontPoppins] },
  footer: {
    mark: { src: '/brand/logo.png', width: 644, height: 480 },
    columns: [
      { title: 'Product', links: [{ href: '/features', label: 'Features' }, { href: '/how-it-works', label: 'How It Works' }, { href: '/app', label: 'Mobile App' }] },
      { title: 'Solutions', links: audiences.map((a) => ({ href: `/applications#${a.id}`, label: shortNames[a.id] })) },
      { title: 'Company', links: [{ href: '/blog', label: 'Insights' }, { href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }] },
      { title: 'Get in touch', links: [quote, { href: '/applications#resellers', label: 'Become a reseller' }, { href: '/#demo', label: 'Try a detection' }] },
    ],
  },
  cta: { heading: 'Ready to protect your field?', actions: [{ href: '/contact', label: 'Request a Quote', class: 'btn-light' }, { href: '/how-it-works', label: 'How it works', class: 'btn-secondary' }] },
  og: {
    background: '#14281D',
    ink: '#FFFFFF',
    muted: '#C9D6CC',
    mark: { file: 'brand/logo-white.png', width: 215, height: 160, png: true },
    pages: () => [
      { slug: 'index', title: 'APEX' },
      { slug: 'about', title: 'About APEX' },
      { slug: 'features', title: 'APEX features' },
      { slug: 'how-it-works', title: 'How APEX works' },
      { slug: 'app', title: 'APEX Mobile App' },
      { slug: 'applications', title: 'Where you can use APEX' },
      { slug: 'contact', title: 'Contact APEX' },
      { slug: 'blog', title: 'APEX Insights' },
      { slug: 'credits', title: 'Photo credits' },
    ],
  },
  llms: {
    description: 'APEX is a solar-powered smart monkey deterrent system for fields and outdoor spaces.',
    facts: [],
    before: () => [],
    after: () => [],
  },
};
