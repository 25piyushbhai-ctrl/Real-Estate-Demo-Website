import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { readStore } from '@/lib/server-store';
import InsightsFilterClient from '@/components/InsightsFilterClient';
import NewsletterSection from '@/components/NewsletterSection';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Jaipur Real Estate Insights, Buying Guides & Market News',
  description:
    'Read in-depth Jaipur property guides covering JDA & RERA verification, Vaishali Nagar, Mansarovar, Jagatpura, commercial investing, and home buying checklists.',
};

export default async function InsightsPage() {
  const store = await readStore();
  const articles = store.insights;

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      <section className="bg-[#101B2D] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">Insights</span>
          </nav>
          <p className="text-xs text-[#C5A46D] tracking-[0.16em] uppercase">
            Property Junction Journal
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Jaipur Real Estate Insights &amp; Guides
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Practical research on Jaipur localities, JDA &amp; RERA documentation checks,
            commercial fundamentals, and disciplined home buying.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <InsightsFilterClient articles={articles} />
      </section>

      <NewsletterSection />
    </div>
  );
}
