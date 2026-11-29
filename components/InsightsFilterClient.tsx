'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import SafeImage from './SafeImage';
import { LUXURY_EASE } from './MotionPrimitives';
import type { InsightArticle } from '@/lib/types';

export default function InsightsFilterClient({
  articles,
}: {
  articles: InsightArticle[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['All', ...unique];
  }, [articles]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const leadArticle = selectedCategory === 'All' ? filtered[0] : null;
  const gridArticles = leadArticle ? filtered.slice(1) : filtered;

  return (
    <div className="space-y-10">
      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D9D4CA]">
        <div
          role="tablist"
          aria-label="Filter insights by topic"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold border transition-colors rounded-[2px] ${
                  active
                    ? 'bg-[#101B2D] text-[#C5A46D] border-[#101B2D]'
                    : 'bg-white text-[#575757] border-[#D9D4CA] hover:border-[#101B2D] hover:text-[#101B2D]'
                }`}
              >
                {cat === 'All' ? `All Guides (${articles.length})` : cat}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-[#575757] tabular-nums">
          {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
        </p>
      </div>

      {/* Featured Broadsheet Lead Article (when viewing All) */}
      {leadArticle && (
        <motion.article
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: LUXURY_EASE }}
          className="group bg-white border border-[#D9D4CA] hover:border-[#C5A46D] transition-colors grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
        >
          <Link
            href={`/insights/${leadArticle.slug}`}
            className="lg:col-span-7 relative min-h-[280px] lg:min-h-[400px] bg-[#101B2D] overflow-hidden block"
          >
            <SafeImage
              src={leadArticle.coverImage}
              alt={leadArticle.title}
              priority
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/60 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-5 text-xs font-medium text-[#E6CFA5] tracking-wide uppercase">
              Featured Briefing
            </span>
          </Link>

          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3.5">
              <p className="text-xs text-[#9A7A43] font-medium">
                {leadArticle.category} · {leadArticle.publishedAt} ·{' '}
                {leadArticle.readTimeMinutes} min read
              </p>
              <Link href={`/insights/${leadArticle.slug}`}>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D] group-hover:text-[#9A7A43] transition-colors leading-tight">
                  {leadArticle.title}
                </h2>
              </Link>
              <p className="text-sm sm:text-base text-[#575757] leading-relaxed">
                {leadArticle.excerpt}
              </p>
            </div>
            <div className="pt-5 border-t border-[#E8E3DA] flex items-center justify-between text-xs">
              <span className="text-[#858585]">{leadArticle.author}</span>
              <Link
                href={`/insights/${leadArticle.slug}`}
                className="inline-flex items-center gap-1.5 font-semibold text-[#101B2D] group-hover:text-[#9A7A43]"
              >
                Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.article>
      )}

      {/* Remaining Editorial Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {gridArticles.map((article) => (
          <motion.article
            layout
            key={article.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="group bg-white border border-[#D9D4CA] hover:border-[#C5A46D] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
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
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <p className="text-xs text-[#858585]">
                  {article.category} · {article.publishedAt} · {article.readTimeMinutes}{' '}
                  min read
                </p>
                <Link href={`/insights/${article.slug}`}>
                  <h2 className="font-editorial text-2xl font-semibold text-[#101B2D] group-hover:text-[#9A7A43] transition-colors leading-snug">
                    {article.title}
                  </h2>
                </Link>
                <p className="text-sm text-[#575757] leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8E3DA] flex items-center justify-between text-xs">
                <span className="text-[#858585] truncate">{article.author}</span>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#101B2D] group-hover:text-[#9A7A43] shrink-0"
                >
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
