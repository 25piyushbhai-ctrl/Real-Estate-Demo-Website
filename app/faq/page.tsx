import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SEED_FAQS } from '@/lib/seed-data';
import { serializeJsonLd } from '@/lib/property-utils';
import FaqAccordionClient from '@/components/FaqAccordionClient';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions — Jaipur Real Estate & Approvals',
  description:
    'Answers to common questions about buying, renting, selling, JDA & RERA approvals, and property consultations in Jaipur with Property Junction.',
};

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SEED_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <section className="bg-[#101B2D] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">FAQ</span>
          </nav>
          <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
            Client Guidance
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Clear answers regarding our advisory process, Jaipur localities, and statutory
            documentation verification.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-12">
        <FaqAccordionClient faqs={SEED_FAQS} />

        <div className="bg-[#101B2D] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
              Still Have a Specific Question?
            </h2>
            <p className="text-sm text-white/75">
              Speak directly with RK Reddy for confidential guidance tailored to your
              requirement.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 bg-[#C5A46D] text-[#101B2D] text-xs font-semibold hover:bg-[#d4b681] transition-colors whitespace-nowrap text-center rounded-[2px]"
          >
            Contact Property Junction
          </Link>
        </div>
      </section>
    </div>
  );
}
