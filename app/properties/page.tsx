import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { readStore } from '@/lib/server-store';
import SafeImage from '@/components/SafeImage';
import PropertyListingClient from '@/components/PropertyListingClient';
import type {
  FurnishingStatus,
  PropertyAvailability,
  PropertyCategory,
  PropertyPurpose,
} from '@/lib/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Properties in Jaipur — Explore Curated Listings',
  description:
    'Search residential apartments, villas, independent houses, plots, and commercial properties across Vaishali Nagar, Mansarovar, Malviya Nagar, Jagatpura, Ajmer Road, and Tonk Road in Jaipur.',
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const store = await readStore();

  const purposeParam = typeof params.purpose === 'string' ? params.purpose : undefined;
  const purpose =
    purposeParam === 'Buy' || purposeParam === 'Rent'
      ? (purposeParam as PropertyPurpose)
      : 'All';
  const query = typeof params.q === 'string' ? params.q : '';
  const locality = typeof params.locality === 'string' ? params.locality : 'All';
  const category =
    typeof params.category === 'string'
      ? (params.category as PropertyCategory)
      : 'All';
  const minBudget =
    typeof params.minBudget === 'string' && params.minBudget
      ? Number(params.minBudget)
      : null;
  const maxBudget =
    typeof params.maxBudget === 'string' && params.maxBudget
      ? Number(params.maxBudget)
      : null;
  const bedrooms =
    typeof params.bedrooms === 'string' && params.bedrooms
      ? Number(params.bedrooms)
      : null;
  const bathrooms =
    typeof params.bathrooms === 'string' && params.bathrooms
      ? Number(params.bathrooms)
      : null;
  const minArea =
    typeof params.minArea === 'string' && params.minArea ? Number(params.minArea) : null;
  const maxArea =
    typeof params.maxArea === 'string' && params.maxArea ? Number(params.maxArea) : null;
  const furnishing =
    typeof params.furnishing === 'string'
      ? (params.furnishing as FurnishingStatus)
      : 'All';
  const availability =
    typeof params.availability === 'string'
      ? (params.availability as PropertyAvailability)
      : 'All';
  const sortParam = typeof params.sort === 'string' ? params.sort : 'newest';
  const sortBy =
    sortParam === 'price-asc' || sortParam === 'price-desc' || sortParam === 'popular'
      ? sortParam
      : 'newest';

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      {/* Architectural Atmospheric Header */}
      <section className="relative bg-[#101B2D] text-white py-14 lg:py-18 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <SafeImage
            src="/images/jaipur-editorial-skyline.jpg"
            alt="Jaipur residential skyline"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#101B2D] via-[#101B2D]/92 to-[#101B2D]/78" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">Properties</span>
          </nav>
          <p className="text-xs text-[#C5A46D] tracking-[0.16em] uppercase">
            Jaipur Portfolio Discovery
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Explore Properties in Jaipur
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Filter illustrative residential, plotted, and commercial sample properties by
            locality, budget, configuration, area, and furnishing. Contact{' '}
            {store.brandConfig.representativeName} directly for live verified availability.
          </p>
        </div>
      </section>

      <PropertyListingClient
        initialProperties={store.properties}
        initialFilters={{
          purpose,
          query,
          locality,
          category,
          minBudget,
          maxBudget,
          bedrooms,
          bathrooms,
          minArea,
          maxArea,
          furnishing,
          availability,
          sortBy,
        }}
      />
    </div>
  );
}
