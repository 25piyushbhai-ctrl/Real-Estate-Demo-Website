import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { readStore } from '@/lib/server-store';
import SafeImage from '@/components/SafeImage';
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
          <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group bg-white border border-[#D9D4CA] hover:border-[#C5A46D] transition-colors flex flex-col overflow-hidden"
            >
              <Link
                href={`/insights/${article.slug}`}
                className="relative aspect-[16/10] bg-[#101B2D] overflow-hidden block"
              >
                <SafeImage
                  src={article.coverImage}
                  alt={article.title}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </Link>
              <div className="p-7 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="text-xs text-[#858585]">
                    {article.category} · {article.publishedAt} · {article.readTimeMinutes}{' '}
                    min read
                  </p>
                  <Link href={`/insights/${article.slug}`}>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#101B2D] group-hover:text-[#9A7A43] transition-colors leading-snug">
                      {article.title}
                    </h2>
                  </Link>
                  <p className="text-sm text-[#575757] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8E3DA] flex items-center justify-between text-xs">
                  <span className="text-[#858585]">{article.author}</span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#101B2D] hover:text-[#9A7A43]"
                  >
                    Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
