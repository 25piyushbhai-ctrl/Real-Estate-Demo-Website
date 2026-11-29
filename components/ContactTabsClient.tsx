'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import EnquiryForm from './EnquiryForm';
import { LUXURY_EASE } from './MotionPrimitives';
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
                className={`relative px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap rounded-[2px] ${
                  active ? 'text-white' : 'text-[#575757] hover:text-[#101B2D]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="contact-tab-pill"
                    transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    className="absolute inset-0 bg-[#101B2D] rounded-[2px]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeType}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: LUXURY_EASE }}
        >
          <EnquiryForm
            defaultType={activeType}
            heading={activeTab.label}
            subheading={activeTab.description}
            showExtraFields={activeType !== 'General Consultation'}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
