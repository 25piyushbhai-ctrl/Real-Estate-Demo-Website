'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MessageSquareQuote, X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

export default function ClientStoriesPlaceholder() {
  const [showShareForm, setShowShareForm] = useState(false);

  return (
    <section className="bg-[#F7F5F0] border-y border-[#D9D4CA]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">
              Client Perspectives
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D]">
              Verified Client Stories Coming Soon
            </h2>
            <p className="text-sm sm:text-base text-[#575757] leading-relaxed">
              Property Junction publishes only genuine, attributable client experiences.
              We never display fabricated ratings or anonymous reviews. Verified homeowner
              and investor stories will appear here as clients choose to share them.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowShareForm((prev) => !prev)}
                className="px-5 py-2.5 bg-[#101B2D] text-white text-xs font-semibold tracking-wide hover:bg-[#1e2f4a] transition-colors rounded-[2px]"
              >
                {showShareForm ? 'Close Submission Form' : 'Share Your Experience'}
              </button>
              <Link
                href="/contact"
                className="px-5 py-2.5 border border-[#101B2D] text-[#101B2D] text-xs font-semibold tracking-wide hover:bg-[#101B2D] hover:text-white transition-colors rounded-[2px]"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            {showShareForm ? (
              <div className="bg-white border border-[#D9D4CA] p-6 sm:p-8">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E8E3DA]">
                  <h3 className="font-editorial text-2xl font-semibold text-[#101B2D]">
                    Submit a Verified Client Note
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowShareForm(false)}
                    aria-label="Close client story form"
                    className="p-2 text-[#575757] hover:text-[#101B2D]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <EnquiryForm
                  defaultType="Client Story"
                  subheading="Worked with RK Reddy and Property Junction in Jaipur? Share your feedback for review and publication."
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    label: 'Residential Advisory',
                    note: 'Reserved for verified family homebuyers across Vaishali Nagar, Mansarovar, Malviya Nagar, and Jagatpura.',
                  },
                  {
                    label: 'Commercial & Land Advisory',
                    note: 'Reserved for verified commercial occupiers, retail investors, and plotted development clients across Jaipur.',
                  },
                ].map((slot) => (
                  <div
                    key={slot.label}
                    className="bg-white border border-[#D9D4CA] p-7 flex flex-col justify-between min-h-[210px]"
                  >
                    <MessageSquareQuote className="w-6 h-6 text-[#C5A46D]" />
                    <div className="space-y-2 pt-6">
                      <p className="text-xs font-semibold text-[#101B2D] tracking-wide">
                        {slot.label}
                      </p>
                      <p className="text-sm text-[#575757] leading-relaxed">
                        {slot.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
