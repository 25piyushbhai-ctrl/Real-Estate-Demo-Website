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
  title: 'Buy Property in Jaipur — Apartments, Villas, Houses & Plots',
  description:
    'Buy residential apartments, luxury villas, independent houses, and residential plots in Jaipur with verified consultation from Property Junction.',
};

const ACQUISITION_STEPS = [
  {
    step: '01',
    title: 'Requirement & Corridor Brief',
    detail: 'Align on Jaipur micro-market, land or built-up preference, Vastu orientation, and all-inclusive budget.',
  },
  {
    step: '02',
    title: 'Curated Tours & JDA / RERA Review',
    detail: 'Inspect shortlisted residences in person and review original title chains, JDA patta, and RERA records where applicable.',
  },
  {
    step: '03',
    title: 'Transparent Negotiation & Handover',
    detail: 'Structured cost-sheet evaluation, fair price representation, and smooth documentation readiness through registration.',
  },
];

export default async function BuyPropertyPage() {
  const store = await readStore();

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      {/* Split Architectural Header */}
      <section className="bg-[#101B2D] text-white border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
              <Link href="/" className="hover:text-[#C5A46D]">
                Home
              </Link>
              <span>/</span>
              <span className="text-white/90">Buy Property</span>
            </nav>
            <p className="text-xs text-[#C5A46D] tracking-[0.16em] uppercase">
              Acquisition Advisory · Jaipur
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-semibold text-white">
              Buy Property in Jaipur
            </h1>
            <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
              Explore illustrative apartments, sandstone villas, independent residences,
              residential plots, and commercial assets across Jaipur. Every live mandate is
              supported by clear title and approval walkthroughs before commitment.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-[16/10] border border-white/15 overflow-hidden bg-[#17263f]">
            <SafeImage
              src="/images/jaipur-courtyard-villa.jpg"
              alt="Contemporary sandstone courtyard villa in Jaipur"
              priority
            />
          </div>
        </div>
      </section>

      {/* 3-Step Buyer Acquisition Protocol */}
      <section className="bg-white border-b border-[#D9D4CA]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-[#E8E3DA]">
            {ACQUISITION_STEPS.map((item) => (
              <div key={item.step} className="md:px-6 first:md:pl-0 last:md:pr-0 space-y-1.5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#9A7A43] tabular-nums">
                  STEP {item.step}
                </p>
                <h2 className="font-editorial text-xl font-semibold text-[#101B2D]">
                  {item.title}
                </h2>
                <p className="text-xs text-[#575757] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PropertyListingClient
        initialProperties={store.properties}
        lockedPurpose="Buy"
      />

      <section className="bg-white border-t border-[#D9D4CA] py-16 lg:py-20">
        <Reveal className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">
              Tailored Search Mandate
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D]">
              Share Your Exact Buying Brief
            </h2>
            <p className="text-sm text-[#575757] leading-relaxed">
              Looking for a specific plot size, Vastu orientation, or private villa not
              listed online? Share your criteria and {store.brandConfig.representativeName}{' '}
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
        </Reveal>
      </section>
    </div>
  );
}
