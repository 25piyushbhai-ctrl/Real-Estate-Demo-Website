import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { readStore } from '@/lib/server-store';
import { serializeJsonLd } from '@/lib/property-utils';
import SafeImage from '@/components/SafeImage';
import { ImageReveal, Reveal } from '@/components/MotionPrimitives';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = await readStore();
  const article = store.insights.find((a) => a.slug === slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      images: [{ url: article.coverImage }],
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = await readStore();
  const article = store.insights.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = store.insights.filter((a) => a.id !== article.id).slice(0, 2);
  const siteUrl = (process.env.APP_URL || 'http://localhost:3000').replace(/\/$/, '');

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Property Junction, Jaipur Real Estate',
    },
    mainEntityOfPage: `${siteUrl}/insights/${article.slug}`,
  };

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />

      <article className="max-w-4xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-10">
        <div className="space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-[#858585] flex items-center gap-2">
            <Link href="/" className="hover:text-[#101B2D]">
              Home
            </Link>
            <span>/</span>
            <Link href="/insights" className="hover:text-[#101B2D]">
              Insights
            </Link>
            <span>/</span>
            <span className="text-[#101B2D] truncate">{article.category}</span>
          </nav>

          <p className="text-xs text-[#9A7A43]">
            {article.category} · {article.publishedAt} · {article.readTimeMinutes} min read
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#101B2D] leading-tight">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-[#575757] leading-relaxed">
            {article.excerpt}
          </p>
          <p className="text-xs text-[#858585] pt-1">Written by {article.author}</p>
        </div>

        <ImageReveal className="relative aspect-[16/9] w-full overflow-hidden bg-[#101B2D] border border-[#D9D4CA]">
          <SafeImage src={article.coverImage} alt={article.title} priority sizes="100vw" />
        </ImageReveal>

        <Reveal className="bg-white border border-[#D9D4CA] p-7 sm:p-10 space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#101B2D]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((para, i) => (
                <p key={i} className="text-sm sm:text-base text-[#333] leading-[1.8]">
                  {para}
                </p>
              ))}
            </section>
          ))}

          <div className="pt-8 border-t border-[#E8E3DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-editorial text-2xl font-semibold text-[#101B2D]">
                Have questions about a Jaipur property?
              </p>
              <p className="text-xs text-[#575757] mt-1">
                Schedule a transparent one-on-one briefing with RK Reddy.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#101B2D] text-white text-xs font-semibold hover:bg-[#1e2f4a] transition-colors rounded-[2px] whitespace-nowrap"
            >
              Book Consultation <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="pt-6 space-y-5">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              Further Reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/insights/${item.slug}`}
                  className="bg-white border border-[#D9D4CA] hover:border-[#C5A46D] p-6 space-y-2 transition-colors"
                >
                  <p className="text-xs text-[#9A7A43]">{item.category}</p>
                  <h3 className="font-editorial text-xl font-semibold text-[#101B2D]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101B2D] hover:text-[#9A7A43]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to All Insights
          </Link>
        </div>
      </article>
    </div>
  );
}
