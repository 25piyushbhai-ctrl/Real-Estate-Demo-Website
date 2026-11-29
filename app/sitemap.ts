import type { MetadataRoute } from 'next';
import { readStore } from '@/lib/server-store';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.APP_URL || 'http://localhost:3000').replace(/\/$/, '');
  const store = await readStore();
  const now = new Date();

  const staticRoutes = [
    '',
    '/properties',
    '/buy',
    '/rent',
    '/commercial',
    '/projects',
    '/about',
    '/contact',
    '/insights',
    '/faq',
    '/saved',
    '/privacy-policy',
    '/terms-and-conditions',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/properties' ? ('weekly' as const) : ('monthly' as const),
    priority: route === '' ? 1 : route === '/properties' ? 0.9 : 0.8,
  }));

  const propertyRoutes = store.properties.map((p) => ({
    url: `${baseUrl}/properties/${p.slug}`,
    lastModified: new Date(p.createdAt),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const insightRoutes = store.insights.map((a) => ({
    url: `${baseUrl}/insights/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...propertyRoutes, ...insightRoutes];
}
