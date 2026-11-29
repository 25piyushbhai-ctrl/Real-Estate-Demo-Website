import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { readStore } from '@/lib/server-store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy explaining how Property Junction, Jaipur Real Estate collects, uses, and protects your enquiry and consultation information.',
};

export default async function PrivacyPolicyPage() {
  const store = await readStore();
  const brand = store.brandConfig;

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      <section className="bg-[#101B2D] text-white py-14 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">Privacy Policy</span>
          </nav>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold">
            Privacy Policy
          </h1>
          <p className="text-xs text-white/65">
            {brand.brandName}, {brand.businessSubtitle} · {brand.location}
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-5 sm:px-8 py-14">
        <div className="bg-white border border-[#D9D4CA] p-7 sm:p-10 space-y-8 text-sm sm:text-base text-[#333] leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a property enquiry, consultation request, or newsletter
              subscription on Property Junction, we collect only the contact details and
              requirement notes you voluntarily provide—such as your name, phone or
              WhatsApp number, email address, preferred Jaipur locality, and budget range.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              2. How We Use Your Information &amp; Demo Mode Notice
            </h2>
            <p>
              In live advisory engagements conducted by phone or WhatsApp with{' '}
              {brand.representativeName}, your details are used strictly to prepare
              relevant Jaipur property shortlists and coordinate site visits. We do not
              sell or rent client contact lists to third-party telemarketers. Please note
              that web forms on this demonstration site record submissions locally for
              preview purposes only and do not transmit data to external email or CRM
              providers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              3. Browser Storage for Favorites &amp; Comparison
            </h2>
            <p>
              To allow guest visitors to bookmark properties and compare listings across
              sessions without creating an account, this website stores your selected
              property IDs locally in your browser’s local storage. You may clear these at
              any time from the Saved &amp; Compare page or your browser settings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              4. Data Access &amp; Deletion Requests
            </h2>
            <p>
              To request correction or removal of an enquiry record you submitted, contact{' '}
              {brand.brandName} directly at{' '}
              <a
                href={`tel:${brand.phoneDisplay.replace(/\s+/g, '')}`}
                className="text-[#101B2D] font-semibold underline underline-offset-4"
              >
                {brand.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
