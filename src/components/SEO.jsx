import { useEffect } from 'react';

const DEFAULT_TITLE = 'Sukshm Technologies — Websites, Custom Software & AI Solutions';
const DEFAULT_DESCRIPTION =
  'Sukshm Technologies builds high-performing websites, custom business software, AI-driven solutions, and Sukshmsoft Retailer — our own inventory & billing platform.';
const DEFAULT_IMAGE = '/logo.png';
const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://sukshmsoft.com';

const pages = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  '/services': {
    title: 'Services — Website Development, Custom Software, AI Solutions',
    description:
      'One partner for design, engineering, and intelligence. Websites, custom business solutions, AI-driven solutions, and product engineering by Sukshm Technologies.',
  },
  '/industries': {
    title: 'Industries We Serve — Retail, Healthcare, Manufacturing & More',
    description:
      'Solutions built for your sector — retail, education, healthcare, manufacturing, logistics, and professional services.',
  },
  '/case-studies': {
    title: 'Case Studies — Real Solutions, Measurable Results',
    description:
      'Real problems, real solutions. See how Sukshm Technologies helped clients cut costs, grow revenue, and ship faster.',
  },
  '/technologies': {
    title: 'Technologies We Use — React, Node.js, Python, AWS & More',
    description:
      'Modern, maintainable, production-proven stack: React, Next.js, Node.js, Python, Laravel, AWS, Docker, and AI tooling.',
  },
  '/about': {
    title: 'About Sukshm Technologies — Small Team, Sharp Focus',
    description:
      'Small team, sharp focus, real outcomes. We combine craft and pragmatism to ship software your business actually uses.',
  },
  '/process': {
    title: 'Our Process — Discover, Design, Build, Launch & Support',
    description:
      'A simple, transparent process from first conversation to long-term support. You always know what’s happening and what comes next.',
  },
  '/contact': {
    title: 'Contact Sukshm Technologies — Start Your Project',
    description:
      'Have an idea? Let’s build it together. Email sukshmsoft@outlook.com or call 8624954249. We respond within one business day.',
  },
};

export default function SEO({ title, description, image, path }) {
  const currentPath = path || window.location.pathname;
  const page = pages[currentPath] || pages['/'];

  useEffect(() => {
    document.title = title || page.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description || page.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title || page.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description || page.description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', `${SITE_URL}${currentPath}`);
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', `${SITE_URL}${image || DEFAULT_IMAGE}`);
  }, [currentPath, title, description, image]);

  return null;
}
