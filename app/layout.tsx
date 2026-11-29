import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { readStore } from '@/lib/server-store';
import { serializeJsonLd } from '@/lib/property-utils';
import { SiteProvider } from '@/components/SiteContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import FloatingActions from '@/components/FloatingActions';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const siteUrl = (process.env.APP_URL || 'http://localhost:3000').replace(/\/$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Property Junction — Luxury Real Estate & Advisory in Jaipur',
    template: '%s | Property Junction, Jaipur Real Estate',
  },
  description:
    'Discover residential villas, luxury apartments, plots, and commercial properties in Jaipur with Property Junction, led by RK Reddy. Trusted property consultation across Jaipur.',
  keywords: [
    'Real Estate in Jaipur',
    'Properties in Jaipur',
    'Flats for Sale in Jaipur',
    'Residential Plots in Jaipur',
    'Luxury Apartments in Jaipur',
    'Commercial Properties in Jaipur',
    'Property Consultant in Jaipur',
    'Property Junction Jaipur',
    'RK Reddy Jaipur Real Estate',
  ],
  openGraph: {
    title: 'Property Junction — Luxury Real Estate & Advisory in Jaipur',
    description:
      'Discover exceptional residential and commercial properties across Jaipur with Property Junction, led by RK Reddy.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Property Junction, Jaipur Real Estate',
    images: [{ url: '/images/hero-jaipur-villa.jpg', width: 1408, height: 768 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Property Junction — Jaipur Real Estate',
    description:
      'Residential villas, luxury apartments, plots, and commercial real estate consultation in Jaipur, Rajasthan.',
    images: ['/images/hero-jaipur-villa.jpg'],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const store = await readStore();
  const brand = store.brandConfig;

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: `${brand.brandName}, ${brand.businessSubtitle}`,
    url: siteUrl,
    telephone: brand.phoneDisplay,
    image: `${siteUrl}/images/hero-jaipur-villa.jpg`,
    areaServed: {
      '@type': 'City',
      name: 'Jaipur',
      containedInPlace: {
        '@type': 'State',
        name: 'Rajasthan',
      },
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jaipur',
      addressRegion: 'Rajasthan',
      addressCountry: 'IN',
    },
    founder: {
      '@type': 'Person',
      name: brand.representativeName,
    },
    sameAs: [brand.instagramUrl, brand.facebookUrl, brand.youtubeUrl].filter(Boolean),
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#17191D]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(localBusinessSchema) }}
        />
        <SiteProvider initialBrandConfig={brand}>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingActions />
        </SiteProvider>
      </body>
    </html>
  );
}
