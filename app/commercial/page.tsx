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
  title: 'Commercial Properties in Jaipur — Offices, Retail & Showrooms',
  description:
    'Explore Grade-A office floors, high-street retail spaces, and commercial investments across Tonk Road, Vaishali Nagar, and Malviya Nagar in Jaipur.',
};

const COMMERCIAL_CRITERIA = [
  {
    title: 'Arterial Visibility & Parking',
    detail: 'Assessment of road width, corner frontage geometry, pedestrian access, and dedicated basement or forecourt parking ratios.',
  },
  {
    title: 'Floor-Plate & Fit-Out Efficiency',
    detail: 'Evaluation of carpet-to-super-built-up ratios, clear ceiling heights, HVAC provisions, and backup power load.',
  },
  {
    title: 'Commercial Sanction & Yield Focus',
    detail: 'Verification of JDA commercial land-use conversion, fire safety norms, and realistic corridor leaseability.',
  },
];

export default async function CommercialPage() {
  const store = await readStore();

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      {/* Rich Charcoal Executive Commercial Header */}
      <section className="bg-[#17191D] text-white border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
              <Link href="/" className="hover:text-[#C5A46D]">
                Home
              </Link>
              <span>/</span>
              <span className="text-white/90">Commercial Properties</span>
            </nav>
            <p className="text-xs text-[#C5A46D] tracking-[0.16em] uppercase">
              Corporate &amp; Retail Real Estate · Jaipur
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-semibold text-white">
              Commercial Properties in Jaipur
            </h1>
            <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
              Strategic Grade-A office floor plates, flagship high-street showrooms, and
              institutional investment locations evaluated on access geometry, building
              specifications, and long-term tenant resilience.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-[16/10] border border-white/15 overflow-hidden bg-[#101B2D]">
            <SafeImage
              src="/images/jaipur-executive-office-interior.jpg"
              alt="Executive Grade-A corporate office suite in Jaipur"
              priority
            />
          </div>
        </div>
      </section>

      {/* Commercial Evaluation Criteria Strip */}
      <section className="bg-white border-b border-[#D9D4CA]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-[#E8E3DA]">
            {COMMERCIAL_CRITERIA.map((item) => (
              <div key={item.title} className="md:px-6 first:md:pl-0 last:md:pr-0 space-y-1.5">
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
        lockedCategories={['Commercial Spaces', 'Office Spaces']}
      />

      <section className="bg-[#17191D] text-white py-16 lg:py-20">
        <Reveal className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
              Commercial Mandate
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
              Discuss Commercial Acquisition or Leasing
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Whether establishing a corporate headquarters, expanding a retail showroom,
              or evaluating commercial assets along Tonk Road, Vaishali Nagar, or Malviya
              Nagar, consult directly with {store.brandConfig.representativeName}.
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
        </Reveal>
      </section>
    </div>
  );
}
