import { useEffect } from 'react';

const DEFAULT_TITLE = 'Sukshmsoft Technologies — Custom Software, Websites & AI';
const DEFAULT_DESCRIPTION =
  'Sukshmsoft Technologies works on custom software, websites, AI workflow automation, agents and prototypes shaped around business needs.';
const DEFAULT_IMAGE = '/logo.png';
const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://www.sukshmsoft.com';

const pages = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  '/services': {
    title: 'Services — Website Development, Custom Software, AI Solutions',
    description:
      'Custom software, websites and AI workflow services scoped around your business requirements.',
  },
  '/industries': {
    title: 'Industries We Serve — Retail, Healthcare, Manufacturing & More',
    description:
      'Solutions built for your sector — retail, education, healthcare, manufacturing, logistics, and professional services.',
  },
  '/case-studies': {
    title: 'Illustrative Projects — Sukshmsoft Technologies',
    description:
      'Explore illustrative workflow examples. These are not client engagements or measured outcomes.',
  },
  '/technologies': {
    title: 'Engineering Approach — Sukshmsoft Technologies',
    description:
      'How we consider business requirements, integrations, security and maintenance when planning software.',
  },
  '/about': {
    title: 'About Sukshmsoft Technologies',
    description:
      'Learn about Sukshmsoft Technologies and its approach to custom software, websites and AI-enabled workflows.',
  },
  '/process': {
    title: 'Our Process — Discover, Design, Build, Launch & Support',
    description:
      'A clear project process with review points, deliverables and next steps agreed in the project plan.',
  },
  '/contact': {
    title: 'Contact Sukshmsoft Technologies',
    description:
      'Contact Sukshmsoft Technologies to discuss a software, website or AI workflow requirement.',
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
  }, [currentPath, title, description, image, page.title, page.description]);

  return null;
}
