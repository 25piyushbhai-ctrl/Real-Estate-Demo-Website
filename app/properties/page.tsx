import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { readStore } from '@/lib/server-store';
import PropertyListingClient from '@/components/PropertyListingClient';
import type { PropertyCategory, PropertyPurpose } from '@/lib/types';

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

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      {/* Page Header */}
      <section className="bg-[#101B2D] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">Properties</span>
          </nav>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Explore Properties in Jaipur
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Filter illustrative residential, plotted, and commercial portfolio samples by
            locality, budget, configuration, and furnishing. Contact Property Junction for
            live verified availability.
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
        }}
      />
    </div>
  );
}
