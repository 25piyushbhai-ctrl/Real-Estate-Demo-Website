'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GitCompare, MessageCircle } from 'lucide-react';
import { useSite } from './SiteContext';
import { buildWhatsAppUrl } from '@/lib/property-utils';

export default function FloatingActions() {
  const pathname = usePathname();
  const { compareIds, brandConfig } = useSite();

  // Hide on admin dashboard or property detail mobile where dedicated bottom bar is active
  if (pathname.startsWith('/admin')) {
    return null;
  }

  const isPropertyDetail = pathname.startsWith('/properties/') && pathname !== '/properties';
  const whatsappUrl = buildWhatsAppUrl(
    brandConfig.whatsappDigits,
    'Hello Property Junction (RK Reddy), I am visiting your website and would like to enquire about properties in Jaipur.'
  );

  return (
    <div
      className={`fixed right-5 z-30 flex flex-col items-end gap-2.5 ${
        isPropertyDetail ? 'bottom-20 lg:bottom-6' : 'bottom-5'
      }`}
    >
      {compareIds.length > 0 && pathname !== '/saved' && (
        <Link
          href="/saved#compare"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#101B2D] text-white border border-[#C5A46D]/60 text-xs font-medium shadow-lg hover:bg-[#17263f] transition-colors rounded-[2px]"
        >
          <GitCompare className="w-4 h-4 text-[#C5A46D]" />
          <span className="tabular-nums">Compare ({compareIds.length}/3)</span>
        </Link>
      )}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Property Junction on WhatsApp"
        className="inline-flex items-center gap-2 px-4 py-3 bg-[#101B2D] text-white border border-[#C5A46D]/70 hover:bg-[#C5A46D] hover:text-[#101B2D] transition-colors shadow-lg rounded-[2px]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
          WhatsApp Advisory
        </span>
      </a>
    </div>
  );
}
