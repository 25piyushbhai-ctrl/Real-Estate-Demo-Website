'use client';

import React, { useState } from 'react';
import EnquiryForm from './EnquiryForm';
import type { EnquiryType } from '@/lib/types';

const LEAD_TABS: { type: EnquiryType; label: string; description: string }[] = [
  {
    type: 'Buy Property',
    label: 'Buy Property',
    description:
      'Share your preferred Jaipur locality, property category, and budget to receive a tailored shortlist.',
  },
  {
    type: 'Rent Property',
    label: 'Rent Property',
    description:
      'Tell us your move-in timeline, furnishing preference, and desired neighbourhood.',
  },
  {
    type: 'Sell Property',
    label: 'Sell Property',
    description:
      'List your Jaipur residence, plot, or commercial asset discreetly with Property Junction.',
  },
  {
    type: 'Commercial Property',
    label: 'Commercial',
    description:
      'Consult on corporate office floor plates, retail showrooms, or investment spaces.',
  },
  {
    type: 'General Consultation',
    label: 'Consultation',
    description:
      'Book a general advisory conversation with RK Reddy on Jaipur corridors or JDA/RERA verification.',
  },
];

export default function ContactTabsClient() {
  const [activeType, setActiveType] = useState<EnquiryType>('Buy Property');
  const activeTab = LEAD_TABS.find((t) => t.type === activeType) ?? LEAD_TABS[0];

  return (
    <div className="bg-white border border-[#D9D4CA] p-6 sm:p-8 space-y-6">
      <div>
        <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase mb-3">
          Select Enquiry Type
        </p>
        <div
          role="tablist"
          aria-label="Enquiry form type"
          className="flex flex-wrap gap-1.5 p-1 bg-[#F7F5F0] border border-[#E8E3DA]"
        >
          {LEAD_TABS.map((tab) => {
            const active = tab.type === activeType;
            return (
              <button
                key={tab.type}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveType(tab.type)}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap rounded-[2px] ${
                  active
                    ? 'bg-[#101B2D] text-white'
                    : 'text-[#575757] hover:text-[#101B2D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <EnquiryForm
        key={activeType}
        defaultType={activeType}
        heading={activeTab.label}
        subheading={activeTab.description}
        showExtraFields={activeType !== 'General Consultation'}
      />
    </div>
  );
}
