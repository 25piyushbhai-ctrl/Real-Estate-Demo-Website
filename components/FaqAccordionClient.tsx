'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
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
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const visible =
    selectedCategory === 'All'
      ? faqs
      : faqs.filter((f) => f.category === selectedCategory);

  return (
    <div className="space-y-8">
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
                  ? 'bg-[#101B2D] text-white border-[#101B2D]'
                  : 'bg-white text-[#575757] border-[#D9D4CA] hover:border-[#101B2D] hover:text-[#101B2D]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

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
                    className={`w-5 h-5 text-[#101B2D] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  className="px-6 pb-6 text-sm sm:text-base text-[#444] leading-relaxed"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
