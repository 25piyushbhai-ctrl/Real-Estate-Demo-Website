import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-[#F7F5F0] min-h-[82vh] pt-[72px] flex items-center justify-center px-5">
      <div className="max-w-xl w-full bg-white border border-[#D9D4CA] p-10 sm:p-14 text-center space-y-5">
        <p className="text-xs tracking-[0.2em] uppercase text-[#9A7A43] tabular-nums">
          Error 404
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#101B2D]">
          This Page Could Not Be Located
        </h1>
        <p className="text-sm sm:text-base text-[#575757] leading-relaxed">
          The property listing or editorial page you requested may have been moved or
          updated. Return to our Jaipur portfolio to continue exploring.
        </p>
        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#101B2D] text-white text-xs font-semibold hover:bg-[#1e2f4a] transition-colors rounded-[2px]"
          >
            Return Home <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#101B2D] text-[#101B2D] text-xs font-semibold hover:bg-[#101B2D] hover:text-white transition-colors rounded-[2px]"
          >
            Explore Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
