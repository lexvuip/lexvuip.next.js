import sitemapDates from '../data/sitemap-dates.json';
import { blogs } from '../data/blogs';
import { ipServices, paralegalServices, customServices } from '../data/services';

// Only real content dates are published. A route with no known date gets no
// <lastmod> at all, which Google treats as neutral — unlike a build timestamp,
// which is wrong on every deploy. Regenerate with `npm run sitemap:dates`.
function entry(route, baseUrl, { changeFrequency, priority }) {
  const day = sitemapDates[route];
  return {
    url: `${baseUrl}${route}`,
    changeFrequency,
    priority,
    ...(day ? { lastModified: new Date(`${day}T00:00:00Z`) } : {}),
  };
}

export default function sitemap() {
  const region = process.env.NEXT_PUBLIC_REGION || 'GLOBAL';
  const baseUrl = region === 'IN' ? 'https://www.lexvuip.in' : 'https://www.lexvuip.com';

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/contact',
    '/blog',
    '/security',
    '/founder',
    '/llm-info',
    '/privacy-policy',
    '/terms-of-service',
    '/cookie-policy',
    '/service/ipsolutions',
    '/service/Patent-Drawings',
    ...(region === 'IN' ? [] : ['/patent-drawing-cost']),
    ...(paralegalServices.length > 0 ? ['/service/paralegalsolutions'] : []),
    ...(customServices.length > 0 ? ['/service/customsolutions'] : []),
  ].map((route) =>
    entry(route, baseUrl, {
      changeFrequency: 'monthly',
      priority: route === '' ? 1.0 : 0.8,
    }),
  );

  const blogRoutes = blogs.map((blog) =>
    entry(`/blog/${blog.slug}`, baseUrl, { changeFrequency: 'weekly', priority: 0.6 }),
  );

  const ipRoutes = ipServices.map((service) =>
    entry(`/service/ipsolutions/${service.slug}`, baseUrl, {
      changeFrequency: 'monthly',
      priority: 0.7,
    }),
  );

  const paralegalRoutes = paralegalServices.map((service) =>
    entry(`/service/paralegalsolutions/${service.slug}`, baseUrl, {
      changeFrequency: 'monthly',
      priority: 0.7,
    }),
  );

  const customRoutes = customServices.map((service) =>
    entry(`/service/customsolutions/${service.slug}`, baseUrl, {
      changeFrequency: 'monthly',
      priority: 0.6,
    }),
  );

  return [...staticRoutes, ...blogRoutes, ...ipRoutes, ...paralegalRoutes, ...customRoutes];
}
