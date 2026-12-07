// Checks the built homepage (dist/index.html) word for word against the approved copy.
// The approved copy is listed here on purpose, separately from src/components/home/homeContent.ts,
// so a wrong edit to the content file is caught rather than copied.
// Run after `npm run build`:  npm run check:copy
import fs from 'node:fs/promises';

const title = 'Web Development & Digital Marketing Agency | ITGS';
const description = 'ITGS is a web development and digital marketing agency. We build websites and apps, run SEO and bring you qualified leads. Get a free proposal today.';

const required = [
  // Header
  'Services', 'Industries', 'Work', 'Pricing', 'Insights', 'About', 'Get a Free Proposal',
  // Hero
  'Web development and digital marketing agency', 'Websites and apps that bring you leads.',
  'One team for web development, mobile apps, SEO and lead generation. We work with clients in the US, UK, UAE and Pakistan.',
  'Enter your website or email', 'Get My Free Proposal', 'Top Rated on Upwork. 7+ years of client work.', 'See our work', 'Trusted by',
  // Stats
  '[X]+ Projects delivered', '[X]+ Clients served', '7+ Years of experience', '4 Markets: US, UK, UAE, Pakistan',
  // Services
  'Web development, SEO and marketing from one team',
  'Many businesses hire one company for the website, another for SEO and a third for ads. When leads do not come, each one blames the other. At ITGS the people who build your website also bring the traffic to it. So one team answers for the result.',
  'Build', 'Grow', 'Commerce',
  'Web Development', 'We are a web development company that builds fast websites in React, Next.js, WordPress and Shopify. Your team can update them without calling a developer.', 'Web development services',
  'Mobile App Development', 'We design and build iOS and Android apps, from the first screen to the app store listing.', 'Mobile app development',
  'UI/UX Design', 'We plan each screen around what your customer came to do. Then we make it look good.', 'UI/UX design services',
  'Our SEO services cover keyword research, page fixes, content and links. You get a plain report every month.', 'SEO services',
  'Digital Marketing', 'We run Google Ads, Meta Ads and social media, and we track what each campaign brings back.', 'Digital marketing services',
  'Lead Generation', 'We find your buyers, reach out to them and book calls for your sales team.', 'Lead generation services',
  'eCommerce', 'We build online stores and manage listings on Amazon, eBay, Walmart, TikTok Shop and Shopify.', 'eCommerce development',
  'Graphic Design', 'Logos, brand kits, social posts and ad creatives that match your website.', 'Graphic design services',
  'Virtual Assistance', 'Trained assistants for store updates, customer replies and daily admin work.', 'Virtual assistant services',
  'View all services',
  // Case studies
  'Our work', 'Here are a few projects we built and still look after.',
  'SellerDesk UK: stock and order management for eBay sellers',
  'A UK supplier needed its eBay sellers to see live stock across several warehouses. We built the platform that now runs it.',
  'Result: [X]% [real result]', 'Web App', 'eBay', 'Multi-warehouse',
  '[Project name]: [one line]', 'Result: [real result]', '[Service]', '[Industry]', 'View all work',
  // Industries
  'Industries we work with',
  'Enterprise', 'Large websites and internal tools that many teams use every day.',
  'Government', 'Clear, accessible websites and portals that follow public sector rules.',
  'B2B SaaS', 'Product websites and dashboards that turn visitors into demo requests.',
  'Online stores and marketplace accounts that sell more with less manual work.',
  'Real Estate', 'Property websites and ad campaigns that bring in buyer enquiries.',
  // Process
  'How we work',
  '01 Discover We ask about your business, your customers and what you want from this project.',
  '02 Define You get a written plan with scope, cost and dates before any work starts.',
  '03 Deliver We build in short rounds and show you progress every week.',
  '04 Improve After launch we track the numbers and keep fixing what is slow or weak.',
  // Why ITGS
  'Why companies choose ITGS',
  'You do not have to manage five vendors. You talk to one project lead, and that person answers for the whole job.',
  'One team builds your website and markets it.', 'You see the plan and the price before we start.',
  'You get a short report every week in plain English.', 'We stay with you after launch.',
  // Testimonials
  'What our clients say', '[Real client quote]', '[Name]', '[Role], [Company]',
  // Insights
  'Short guides from our team on websites, SEO and online selling.',
  'How much does a business website cost in 2026?', 'SEO or Google Ads: which one should a new business start with?',
  'How to get your first 100 sales on eBay UK', 'Read all insights',
  // FAQ
  'Questions we hear often',
  'How much does a website cost?', 'It depends on the number of pages and the features you need. Most of our website projects fall between [lowest price] and [highest price] in US dollars. You get a fixed quote after a short call.',
  'How long does it take to build a website?', 'A small business website takes about [number] weeks. Larger sites and web apps take longer, and we give you the dates in writing before we start.',
  'How long does SEO take to work?', 'SEO is slow at the start. Most sites see the first movement in a few months, and steady results take longer. Anyone who promises page one in a few weeks is guessing.',
  'Do you work with clients outside Pakistan?', 'Yes. Most of our clients are in the US, UK and UAE. We work in English and set meetings in your time zone.',
  'Do you offer support after launch?', 'Yes. Every project includes [number] days of free support. After that you can pick a monthly support plan or pay per task.',
  'Which technologies do you use?', 'For websites we use React, Next.js, WordPress and Shopify. For apps and custom tools we choose what fits the project and explain why.',
  // Final CTA
  'Get your free proposal', 'Tell us what you need. We will reply within [number] hours with a plan, a price and a timeline.',
  'Name', 'Email', 'Service', 'Budget range', '[ranges]', 'No obligation. We reply to every message.',
  // Footer
  'ITGS is a web development and digital marketing agency serving clients in the US, UK, UAE and Pakistan.',
  'Company', 'Contact', '[Office address]', '[Phone]', '[WhatsApp]', '[Email]',
  // Mobile sticky bar
  'Free Proposal', 'WhatsApp',
];

// How many times a placeholder must appear.
const counts = { '[Client logo]': 6, '[Real client quote]': 3, '[Project name]: [one line]': 2 };

// Invented sample content from the Figma file. None of it may ship.
const banned = [
  'Apexcorp', 'Veridian', 'Northgate', 'Al-Noor', 'Kinetix', 'Meridian',
  'Vanguard', 'Gulf Retail', 'Civic Portal',
  'Daniel Mercer', 'Faisal Al-Mansoor', 'Hannah Bennett',
  '(555)', '(512)', '+971', 'Austin', 'London', 'Dubai', '$', '24 hours', 'hello@itgstech.com',
];

const html = await fs.readFile('dist/index.html', 'utf8');
const decode = (value) => value
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");
const body = html.slice(html.indexOf('<div id="root">'), html.indexOf('id="itgs-page-data"'));
const text = decode(body
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ')
  .replace(/\splaceholder="([^"]*)"/g, '> $1 <')
  .replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');

const problems = [];
for (const phrase of required) if (!text.includes(phrase)) problems.push(`Missing copy: "${phrase}"`);
for (const [phrase, expected] of Object.entries(counts)) {
  const found = text.split(phrase).length - 1;
  if (found !== expected) problems.push(`"${phrase}" appears ${found} times, expected ${expected}`);
}
for (const phrase of banned) if (text.includes(phrase)) problems.push(`Banned sample content present: "${phrase}"`);

const pageTitle = decode(html.match(/<title>(.*?)<\/title>/)?.[1] || '');
if (pageTitle !== title) problems.push(`Title is "${pageTitle}"`);
const pageDescription = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '');
if (pageDescription !== description) problems.push(`Meta description is "${pageDescription}"`);
for (const property of ['og:title', 'twitter:title']) if (!html.includes(`"${property}" content="${title.replace('&', '&amp;')}"`)) problems.push(`${property} does not match the title`);
if (!/<link rel="canonical" href="[^"]+\/" /.test(html)) problems.push('Canonical link is missing');
const h1 = html.match(/<h1[\s>]/g)?.length || 0;
if (h1 !== 1) problems.push(`Found ${h1} h1 elements`);
const graph = JSON.parse(html.match(/id="itgs-structured-data"[^>]*>(.*?)<\/script>/)[1])['@graph'];
for (const type of ['Organization', 'WebSite', 'FAQPage']) if (!graph.some((node) => node['@type'] === type)) problems.push(`JSON-LD ${type} is missing`);
if (graph.some((node) => node['@type'] === 'Review' || node.review || node.aggregateRating)) problems.push('Review schema must not ship before real testimonials exist');
if (graph.find((node) => node['@type'] === 'FAQPage')?.mainEntity.length !== 6) problems.push('FAQPage must carry the six approved questions');

const placeholders = [...new Set(text.match(/\[[^\]]+\]/g) || [])];
console.log(`Open placeholders on the page (${placeholders.length}): ${placeholders.join(' ')}`);
if (problems.length) {
  console.error(`\nHomepage copy check FAILED (${problems.length}):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Homepage copy check passed: ${required.length} phrases present, ${banned.length} banned phrases absent.`);
