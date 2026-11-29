import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { readStore } from '@/lib/server-store';
import { formatIndianCurrency, serializeJsonLd } from '@/lib/property-utils';
import PropertyDetailClient from '@/components/PropertyDetailClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = await readStore();
  const property = store.properties.find((p) => p.slug === slug);

  if (!property) {
    return { title: 'Property Not Found' };
  }

  return {
    title: `${property.title} in ${property.locality}, Jaipur`,
    description: `${property.purpose} ${property.category} in ${property.locality}, Jaipur (${formatIndianCurrency(
      property.price,
      property.purpose
    )}). ${property.summary}`,
    openGraph: {
      title: `${property.title} — ${property.locality}, Jaipur`,
      description: property.summary,
      images: property.images[0] ? [{ url: property.images[0] }] : undefined,
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = await readStore();
  const property = store.properties.find((p) => p.slug === slug);

  if (!property) {
    notFound();
  }

  const similar = store.properties
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.category === property.category || p.locality === property.locality)
    )
    .slice(0, 3);

  const fallbackSimilar =
    similar.length > 0
      ? similar
      : store.properties.filter((p) => p.id !== property.id).slice(0, 3);

  const siteUrl = (process.env.APP_URL || 'http://localhost:3000').replace(/\/$/, '');
  const propertyJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.summary,
    url: `${siteUrl}/properties/${property.slug}`,
    image: property.images.map((img) =>
      img.startsWith('http') ? img : `${siteUrl}${img}`
    ),
    datePosted: property.createdAt,
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'INR',
      availability:
        property.status === 'Available'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/SoldOut',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: `${property.locality}, Jaipur`,
      addressRegion: 'Rajasthan',
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(propertyJsonLd) }}
      />
      <PropertyDetailClient
        property={property}
        similarProperties={fallbackSimilar}
      />
    </>
  );
}
