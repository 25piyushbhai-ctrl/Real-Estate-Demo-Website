'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Search, X } from 'lucide-react';
import { LUXURY_EASE } from './MotionPrimitives';
import type { FaqItem } from '@/lib/types';

const CATEGORIES: Array<FaqItem['category'] | 'All'> = [
  'All',
  'Buying',
  'Renting',
  'Legal & Approvals',
  'Consultation',
];

export default function FaqAccordionClient({ faqs }: { faqs: FaqItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<FaqItem['category'] | 'All'>(
    'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const visible = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqs.filter((f) => {
      if (selectedCategory !== 'All' && f.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
      );
    });
  }, [faqs, selectedCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Instant Search + Category Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter FAQs by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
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
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#858585] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search JDA, RERA, leasing..."
            aria-label="Search frequently asked questions"
            className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-[#D9D4CA] text-[#17191D] placeholder:text-[#858585] focus:outline-none focus:border-[#101B2D] rounded-[2px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear FAQ search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#858585] hover:text-[#101B2D]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="bg-white border border-[#D9D4CA] p-10 text-center space-y-3">
          <p className="font-editorial text-2xl font-semibold text-[#101B2D]">
            No matching questions found
          </p>
          <p className="text-sm text-[#575757]">
            Try clearing your search or reach RK Reddy directly for tailored Jaipur
            real estate guidance.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="px-5 py-2 bg-[#101B2D] text-white text-xs font-semibold rounded-[2px]"
          >
            Show All Questions
          </button>
        </div>
      ) : (
        <div className="bg-white border border-[#D9D4CA] divide-y divide-[#E8E3DA]">
          {visible.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F4] transition-colors"
                  >
                    <span className="space-y-1">
                      <span className="block text-[11px] text-[#9A7A43] font-medium">
                        {item.category}
                      </span>
                      <span className="block font-editorial text-xl sm:text-2xl font-semibold text-[#101B2D]">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#101B2D] shrink-0 transition-transform duration-250 ${
                        isOpen ? 'rotate-180 text-[#C5A46D]' : ''
                      }`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-sm sm:text-base text-[#444] leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
