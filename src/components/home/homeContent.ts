import type { ServiceId } from '../../lib/routes';

/**
 * Every word shown on the homepage lives here so it can be checked against the approved copy.
 * Text in [square brackets] is an open placeholder: it must stay visible until real content is supplied.
 * `npm run check:copy` (see .claude/skills/homepage-copy-check) verifies the built page against this copy.
 */

/** Digits only, with country code (for example 923001234567). Empty until the real number is supplied. */
export const whatsappNumber = '';
export const whatsappHref = whatsappNumber ? `https://wa.me/${whatsappNumber}` : '';

export const header = {
  menu: [
    { label: 'Services', href: '/services/' },
    { label: 'Industries', href: '/#industries' },
    { label: 'Work', href: '/work/' },
    { label: 'Pricing', href: '/#faq' },
    { label: 'Insights', href: '/insights/' },
    { label: 'About', href: '/company/about/' },
  ],
  button: 'Get a Free Proposal',
} as const;

export const hero = {
  label: 'Web development and digital marketing agency',
  title: 'Websites and apps that bring you leads.',
  subtext: 'One team for web development, mobile apps, SEO and lead generation. We work with clients in the US, UK, UAE and Pakistan.',
  fieldPlaceholder: 'Enter your website or email',
  button: 'Get My Free Proposal',
  proof: 'Top Rated on Upwork. 7+ years of client work.',
  link: 'See our work',
  logosLabel: 'Trusted by',
  logoSlots: Array.from({ length: 6 }, () => '[Client logo]'),
} as const;

export const stats = [
  { value: '[X]+', label: 'Projects delivered' },
  { value: '[X]+', label: 'Clients served' },
  { value: '7+', label: 'Years of experience' },
  { value: '4', label: 'Markets: US, UK, UAE, Pakistan' },
] as const;

export type ServiceIcon = 'code' | 'phone' | 'design' | 'search' | 'megaphone' | 'target' | 'cart' | 'palette' | 'headset';
type ServiceCard = { id: ServiceId; icon: ServiceIcon; title: string; text: string; link: string };

export const services: { title: string; intro: string; groups: { name: string; cards: ServiceCard[] }[]; button: string } = {
  title: 'Web development, SEO and marketing from one team',
  intro: 'Many businesses hire one company for the website, another for SEO and a third for ads. When leads do not come, each one blames the other. At ITGS the people who build your website also bring the traffic to it. So one team answers for the result.',
  groups: [
    { name: 'Build', cards: [
      { id: 'web-development', icon: 'code', title: 'Web Development', text: 'We are a web development company that builds fast websites in React, Next.js, WordPress and Shopify. Your team can update them without calling a developer.', link: 'Web development services' },
      { id: 'mobile-development', icon: 'phone', title: 'Mobile App Development', text: 'We design and build iOS and Android apps, from the first screen to the app store listing.', link: 'Mobile app development' },
      { id: 'ui-ux-design', icon: 'design', title: 'UI/UX Design', text: 'We plan each screen around what your customer came to do. Then we make it look good.', link: 'UI/UX design services' },
    ] },
    { name: 'Grow', cards: [
      { id: 'seo', icon: 'search', title: 'SEO', text: 'Our SEO services cover keyword research, page fixes, content and links. You get a plain report every month.', link: 'SEO services' },
      { id: 'digital-marketing', icon: 'megaphone', title: 'Digital Marketing', text: 'We run Google Ads, Meta Ads and social media, and we track what each campaign brings back.', link: 'Digital marketing services' },
      { id: 'lead-generation', icon: 'target', title: 'Lead Generation', text: 'We find your buyers, reach out to them and book calls for your sales team.', link: 'Lead generation services' },
    ] },
    { name: 'Commerce', cards: [
      { id: 'e-commerce', icon: 'cart', title: 'eCommerce', text: 'We build online stores and manage listings on Amazon, eBay, Walmart, TikTok Shop and Shopify.', link: 'eCommerce development' },
      { id: 'graphic-design', icon: 'palette', title: 'Graphic Design', text: 'Logos, brand kits, social posts and ad creatives that match your website.', link: 'Graphic design services' },
      { id: 'virtual-assistance', icon: 'headset', title: 'Virtual Assistance', text: 'Trained assistants for store updates, customer replies and daily admin work.', link: 'Virtual assistant services' },
    ] },
  ],
  button: 'View all services',
};

export const caseStudies = {
  title: 'Our work',
  intro: 'Here are a few projects we built and still look after.',
  cards: [
    {
      title: 'SellerDesk UK: stock and order management for eBay sellers',
      text: 'A UK supplier needed its eBay sellers to see live stock across several warehouses. We built the platform that now runs it.',
      result: '[X]% [real result]',
      tags: ['Web App', 'eCommerce', 'eBay', 'Multi-warehouse'],
    },
    { title: '[Project name]: [one line]', text: '', result: '[real result]', tags: ['[Service]', '[Industry]'] },
    { title: '[Project name]: [one line]', text: '', result: '[real result]', tags: ['[Service]', '[Industry]'] },
  ],
  resultLabel: 'Result:',
  button: 'View all work',
} as const;

export type IndustryIcon = 'enterprise' | 'government' | 'saas' | 'store' | 'realestate';
export const industries: { title: string; tiles: { icon: IndustryIcon; name: string; text: string }[] } = {
  title: 'Industries we work with',
  tiles: [
    { icon: 'enterprise', name: 'Enterprise', text: 'Large websites and internal tools that many teams use every day.' },
    { icon: 'government', name: 'Government', text: 'Clear, accessible websites and portals that follow public sector rules.' },
    { icon: 'saas', name: 'B2B SaaS', text: 'Product websites and dashboards that turn visitors into demo requests.' },
    { icon: 'store', name: 'eCommerce', text: 'Online stores and marketplace accounts that sell more with less manual work.' },
    { icon: 'realestate', name: 'Real Estate', text: 'Property websites and ad campaigns that bring in buyer enquiries.' },
  ],
};

export const process = {
  title: 'How we work',
  steps: [
    { number: '01', name: 'Discover', text: 'We ask about your business, your customers and what you want from this project.' },
    { number: '02', name: 'Define', text: 'You get a written plan with scope, cost and dates before any work starts.' },
    { number: '03', name: 'Deliver', text: 'We build in short rounds and show you progress every week.' },
    { number: '04', name: 'Improve', text: 'After launch we track the numbers and keep fixing what is slow or weak.' },
  ],
} as const;

export const why = {
  title: 'Why companies choose ITGS',
  paragraph: 'You do not have to manage five vendors. You talk to one project lead, and that person answers for the whole job.',
  points: [
    'One team builds your website and markets it.',
    'You see the plan and the price before we start.',
    'You get a short report every week in plain English.',
    'We stay with you after launch.',
  ],
} as const;

export const testimonials = {
  title: 'What our clients say',
  cards: Array.from({ length: 3 }, () => ({ quote: '[Real client quote]', name: '[Name]', role: '[Role]', company: '[Company]' })),
} as const;

export type InsightIcon = 'cost' | 'search' | 'sales';
export const insights: { title: string; intro: string; cards: { icon: InsightIcon; title: string }[]; button: string } = {
  title: 'Insights',
  intro: 'Short guides from our team on websites, SEO and online selling.',
  cards: [
    { icon: 'cost', title: 'How much does a business website cost in 2026?' },
    { icon: 'search', title: 'SEO or Google Ads: which one should a new business start with?' },
    { icon: 'sales', title: 'How to get your first 100 sales on eBay UK' },
  ],
  button: 'Read all insights',
};

export const faq = { title: 'Questions we hear often' } as const;

export const proposalServices = services.groups.flatMap((group) => group.cards.map((card) => card.title));

export const finalCta = {
  title: 'Get your free proposal',
  text: 'Tell us what you need. We will reply within [number] hours with a plan, a price and a timeline.',
  fields: { name: 'Name', email: 'Email', service: 'Service', budget: 'Budget range' },
  budgetRanges: ['[ranges]'],
  button: 'Get My Free Proposal',
  note: 'No obligation. We reply to every message.',
} as const;

export const footer = {
  line: 'ITGS is a web development and digital marketing agency serving clients in the US, UK, UAE and Pakistan.',
  columns: { services: 'Services', industries: 'Industries', company: 'Company', contact: 'Contact' },
  company: [
    { label: 'About', href: '/company/about/' },
    { label: 'Work', href: '/work/' },
    { label: 'Insights', href: '/insights/' },
    { label: 'Careers', href: '/company/careers/' },
    { label: 'Contact', href: '/contact/' },
  ],
  contact: ['[Office address]', '[Phone]', '[WhatsApp]', '[Email]'],
} as const;

export const stickyBar = { proposal: 'Free Proposal', whatsapp: 'WhatsApp' } as const;
