import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { readStore } from '@/lib/server-store';
import PropertyListingClient from '@/components/PropertyListingClient';
import EnquiryForm from '@/components/EnquiryForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Buy Property in Jaipur — Apartments, Villas, Houses & Plots',
  description:
    'Buy residential apartments, luxury villas, independent houses, and residential plots in Jaipur with verified consultation from Property Junction.',
};

export default async function BuyPropertyPage() {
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
            <span className="text-white/90">Buy Property</span>
          </nav>
          <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
            Acquisition Advisory · Jaipur
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Buy Property in Jaipur
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Explore illustrative apartments, villas, independent residences, residential
            plots, and commercial assets across Jaipur. Every live recommendation is
            supported by clear title and approval checks before booking.
          </p>
        </div>
      </section>

      <PropertyListingClient
        initialProperties={store.properties}
        lockedPurpose="Buy"
      />

      <section className="bg-white border-t border-[#D9D4CA] py-16 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">
              Tailored Search Mandate
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D]">
              Share Your Exact Buying Brief
            </h2>
            <p className="text-sm text-[#575757] leading-relaxed">
              Looking for a specific plot size, Vastu orientation, or private villa
              not listed online? Share your criteria and {store.brandConfig.representativeName}{' '}
              will prepare a curated Jaipur shortlist.
            </p>
          </div>
          <div className="lg:col-span-7 bg-[#F7F5F0] border border-[#D9D4CA] p-7 sm:p-8">
            <EnquiryForm
              defaultType="Buy Property"
              showExtraFields
              heading="Buy Property Requirement"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
