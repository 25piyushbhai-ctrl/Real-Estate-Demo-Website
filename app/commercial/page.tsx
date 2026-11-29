import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { readStore } from '@/lib/server-store';
import PropertyListingClient from '@/components/PropertyListingClient';
import EnquiryForm from '@/components/EnquiryForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Commercial Properties in Jaipur — Offices, Retail & Showrooms',
  description:
    'Explore Grade-A office floors, high-street retail spaces, and commercial investments across Tonk Road, Vaishali Nagar, and Malviya Nagar in Jaipur.',
};

export default async function CommercialPage() {
  const store = await readStore();

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      <section className="bg-[#101B2D] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">Commercial Properties</span>
          </nav>
          <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
            Corporate &amp; Retail Real Estate · Jaipur
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Commercial Properties in Jaipur
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Strategic offices, flagship retail showrooms, and investment-grade business
            locations evaluated on frontage geometry, parking efficiency, and long-term
            commercial viability.
          </p>
        </div>
      </section>

      <PropertyListingClient
        initialProperties={store.properties}
        lockedCategories={['Commercial Spaces', 'Office Spaces']}
      />

      <section className="bg-[#101B2D] text-white py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
              Commercial Mandate
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
              Discuss Commercial Acquisition or Leasing
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Whether establishing a corporate office, expanding a retail brand, or
              evaluating yield-focused commercial assets in Jaipur, speak directly with{' '}
              {store.brandConfig.representativeName}.
            </p>
          </div>
          <div className="lg:col-span-7 bg-white/5 border border-white/15 p-7 sm:p-8">
            <EnquiryForm
              defaultType="Commercial Property"
              dark
              showExtraFields
              heading="Commercial Property Enquiry"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
