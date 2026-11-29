import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { readStore } from '@/lib/server-store';
import SafeImage from '@/components/SafeImage';
import PropertyListingClient from '@/components/PropertyListingClient';
import EnquiryForm from '@/components/EnquiryForm';
import { Reveal } from '@/components/MotionPrimitives';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Rent Property in Jaipur — Furnished Homes & Commercial Leases',
  description:
    'Discover residential apartments, executive villas, and commercial spaces for rent across Jaipur with transparent lease advisory from Property Junction.',
};

const LEASING_STANDARDS = [
  {
    label: 'Turnkey Inspection',
    detail: 'Furnished apartments, executive villas, and retail units reviewed for maintenance and handover readiness.',
  },
  {
    label: 'Clear Lease Terms',
    detail: 'Transparent deposit structure, escalation clauses, lock-in timelines, and maintenance scope upfront.',
  },
  {
    label: 'Corporate & Family Relocation',
    detail: 'Discreet shortlisting near Jaipur airport, institutional belts, and quiet residential enclaves.',
  },
];

export default async function RentPropertyPage() {
  const store = await readStore();

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      {/* Curated Editorial Leasing Header */}
      <section className="bg-[#101B2D] text-white border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
              <Link href="/" className="hover:text-[#C5A46D]">
                Home
              </Link>
              <span>/</span>
              <span className="text-white/90">Rent Property</span>
            </nav>
            <p className="text-xs text-[#C5A46D] tracking-[0.16em] uppercase">
              Residential &amp; Commercial Leasing · Jaipur
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-semibold text-white">
              Rent Property in Jaipur
            </h1>
            <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
              Well-maintained designer apartments, private garden executive residences, and
              high-street commercial leases tailored for relocating families, leadership
              teams, and established brands.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-[16/10] border border-white/15 overflow-hidden bg-[#17263f]">
            <SafeImage
              src="/images/jaipur-master-suite-interior.jpg"
              alt="Turnkey furnished luxury residence interior in Jaipur"
              priority
            />
          </div>
        </div>
      </section>

      {/* Curated Leasing Advisory Strip */}
      <section className="bg-white border-b border-[#D9D4CA]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-[#E8E3DA]">
            {LEASING_STANDARDS.map((item) => (
              <div key={item.label} className="md:px-6 first:md:pl-0 last:md:pr-0 space-y-1.5">
                <h2 className="font-editorial text-xl font-semibold text-[#101B2D]">
                  {item.label}
                </h2>
                <p className="text-xs text-[#575757] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PropertyListingClient
        initialProperties={store.properties}
        lockedPurpose="Rent"
      />

      <section className="bg-white border-t border-[#D9D4CA] py-16 lg:py-20">
        <Reveal className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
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
        </Reveal>
      </section>
    </div>
  );
}
