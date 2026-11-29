import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { readStore } from '@/lib/server-store';
import SavedCompareClient from '@/components/SavedCompareClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Saved Properties & Side-by-Side Comparison',
  description:
    'Review your saved Jaipur properties and compare price, locality, area, bedrooms, bathrooms, and amenities side by side.',
};

export default async function SavedPage() {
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
            <span className="text-white/90">Saved &amp; Compare</span>
          </nav>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Saved Shortlist &amp; Comparison
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Revisit your bookmarked Jaipur properties and evaluate up to three options
            side by side across price, dimensions, and amenities.
          </p>
        </div>
      </section>

      <SavedCompareClient allProperties={store.properties} />
    </div>
  );
}
