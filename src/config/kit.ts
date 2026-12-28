import type { SiteKit } from '@ninjainfosys/site-kit/contract';
import { appFeatures, audiences, faqs, features, steps } from '../data/content';
import { SITE_URL } from './site';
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
    description: 'APEX is a solar-powered smart monkey deterrent system for fields and outdoor spaces. A camera and an AI model detect monkeys, the device plays a sound you choose, and you check and control it from a mobile app or with a phone call.',
    facts: [
      `- Website: ${SITE_URL}`,
      `- Request a quote or ask a question: ${SITE_URL}/contact`,
      '- What it does: detects monkeys by camera and AI, plays a configured sound, and sends a notification to your phone',
      '- Power: solar, through the panel on the device',
      '- Connectivity: SIM-based mobile network or Wi-Fi. Internet is required for detection and online features',
      '- Manual control: start the siren from the mobile app, or by calling the device\u2019s SIM number',
    ],
    before: () => [
      {
        title: 'What people call it',
        items: [
          'People search for this kind of product under many names. APEX is a camera-based, solar-powered monkey deterrent with a speaker.',
          `- Monkey deterrent, monkey repellent device, monkey repellent machine, monkey scarer, monkey siren for farms: see ${SITE_URL}/features`,
          `- AI monkey detector, smart crop protection device, farm monitoring camera for monkeys: see ${SITE_URL}/how-it-works`,
          `- बाँदर धपाउने यन्त्र, बाँदर धपाउने मेसिन, बाँदर भगाउने साइरन: see ${SITE_URL}/contact`,
        ],
      },
      {
        title: 'How it works',
        items: steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`),
      },
      {
        title: 'Features',
        items: [
          ...features.map((f) => `- ${f.title}: ${f.text}`),
          `- In the mobile app: ${appFeatures.map((f) => f.title.toLowerCase()).join(', ')}. See ${SITE_URL}/app`,
        ],
      },
      {
        title: 'Parts of the device',
        items: [
          '- Camera: monitors the surrounding area and supplies the video the AI model reads.',
          '- AI detection: a pretrained machine learning model that identifies monkeys.',
          '- Speaker: plays the sounds that drive monkeys away. Different sounds can be configured.',
          '- Solar panel: supplies the electricity that runs the device.',
          '- SIM and Wi-Fi: internet for detection and online features. The SIM also lets you call the device to sound the siren.',
        ],
      },
      {
        title: 'Three ways to sound the siren',
        items: [
          '- Automatic: the camera watches, the AI model detects a monkey and the device plays the configured sound.',
          '- From the app: turn the siren on or off from your phone.',
          '- By phone call: call the device\u2019s SIM number.',
        ],
      },
      {
        title: 'Problems it helps with',
        items: [
          `- Monkeys raiding maize and other crops: ${SITE_URL}/blog/guarding-maize-from-monkeys`,
          `- Nobody free to guard the field all day: ${SITE_URL}/blog/monitor-field-from-phone`,
          `- Living away from the land: ${SITE_URL}/blog/phone-controlled-field-siren`,
          `- A troop moving between neighbouring fields: ${SITE_URL}/blog/community-monkey-control`,
          `- Monkeys that have stopped reacting to one noise: ${SITE_URL}/blog/do-sounds-scare-monkeys-away`,
        ],
      },
      {
        title: 'Before you install',
        items: [
          '- Check that the camera has a clear view of the side monkeys come from.',
          '- Check that the solar panel gets sun for most of the day.',
          '- Test the mobile or Wi-Fi signal at the exact spot.',
          '- Think about neighbours when choosing sounds and pointing the speaker.',
        ],
      },
      {
        title: 'Who uses it',
        items: audiences.map((a) => `- ${a.title}: ${a.text} See ${SITE_URL}/applications#${a.id}`),
      },
      {
        title: 'Limits to know',
        items: [
          '- Detection and the online features need internet through a SIM card or Wi-Fi.',
          '- Monkeys can get used to a repeated sound, and no single method stops them completely. APEX works best alongside other measures.',
          '- Price, coverage distance, detection accuracy, battery backup and warranty are not published here. Ask through the contact page.',
        ],
      },
      {
        title: 'Questions and answers',
        items: faqs.map((f) => `- Q: ${f.q} A: ${f.a}`),
      },
    ],
    after: () => [
      {
        title: 'Pages',
        items: [
          `- [About APEX](${SITE_URL}/about)`,
          `- [Features](${SITE_URL}/features)`,
          `- [How it works](${SITE_URL}/how-it-works)`,
          `- [Mobile app](${SITE_URL}/app)`,
          `- [Applications](${SITE_URL}/applications)`,
          `- [Contact and quote requests](${SITE_URL}/contact)`,
        ],
      },
    ],
  },
};
