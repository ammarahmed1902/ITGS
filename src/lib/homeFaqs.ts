/** Single source for the homepage FAQ: it renders the visible list and the FAQPage structured data. */
export const homeFaqs = [
  { question: 'How much does a website cost?', answer: 'It depends on the number of pages and the features you need. Most of our website projects fall between [lowest price] and [highest price] in US dollars. You get a fixed quote after a short call.' },
  { question: 'How long does it take to build a website?', answer: 'A small business website takes about [number] weeks. Larger sites and web apps take longer, and we give you the dates in writing before we start.' },
  { question: 'How long does SEO take to work?', answer: 'SEO is slow at the start. Most sites see the first movement in a few months, and steady results take longer. Anyone who promises page one in a few weeks is guessing.' },
  { question: 'Do you work with clients outside Pakistan?', answer: 'Yes. Most of our clients are in the US, UK and UAE. We work in English and set meetings in your time zone.' },
  { question: 'Do you offer support after launch?', answer: 'Yes. Every project includes [number] days of free support. After that you can pick a monthly support plan or pay per task.' },
  { question: 'Which technologies do you use?', answer: 'For websites we use React, Next.js, WordPress and Shopify. For apps and custom tools we choose what fits the project and explain why.' },
] as const;
