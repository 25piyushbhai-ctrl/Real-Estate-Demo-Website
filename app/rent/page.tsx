import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { readStore } from '@/lib/server-store';
import PropertyListingClient from '@/components/PropertyListingClient';
import EnquiryForm from '@/components/EnquiryForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Rent Property in Jaipur — Furnished Homes & Commercial Leases',
  description:
    'Discover residential apartments, executive villas, and commercial spaces for rent across Jaipur with transparent lease advisory from Property Junction.',
};

export default async function RentPropertyPage() {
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
            <span className="text-white/90">Rent Property</span>
          </nav>
          <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
            Residential &amp; Commercial Leasing · Jaipur
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Rent Property in Jaipur
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Well-maintained residences, executive villas, and commercial retail spaces for
            families, corporate leadership, and growing businesses across Jaipur.
          </p>
        </div>
      </section>

      <PropertyListingClient
        initialProperties={store.properties}
        lockedPurpose="Rent"
      />

      <section className="bg-white border-t border-[#D9D4CA] py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">
              Leasing Assistance
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D]">
              Tell Us Your Move-In Timeline
            </h2>
            <p className="text-sm text-[#575757] leading-relaxed">
              Share your desired Jaipur locality, furnishing preference, and monthly rental
              budget. We coordinate private inspections and clear lease documentation.
            </p>
          </div>
          <div className="lg:col-span-7 bg-[#F7F5F0] border border-[#D9D4CA] p-7 sm:p-8">
            <EnquiryForm
              defaultType="Rent Property"
              showExtraFields
              heading="Rental Requirement Form"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
