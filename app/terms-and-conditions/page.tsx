import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { readStore } from '@/lib/server-store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions governing use of the Property Junction, Jaipur Real Estate website, illustrative listings, and advisory consultations.',
};

export default async function TermsPage() {
  const store = await readStore();
  const brand = store.brandConfig;

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      <section className="bg-[#101B2D] text-white py-14 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">Terms &amp; Conditions</span>
          </nav>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-white/65">
            {brand.brandName}, {brand.businessSubtitle} · {brand.location}
          </p>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-5 sm:px-8 py-14">
        <div className="bg-white border border-[#D9D4CA] p-7 sm:p-10 space-y-8 text-sm sm:text-base text-[#333] leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              1. Informational Nature &amp; Illustrative Listings
            </h2>
            <p>
              Content presented on this website—including architectural imagery, schematic
              floor plans, area figures, and properties labeled as &ldquo;Sample
              Property&rdquo; or &ldquo;Illustrative Sample&rdquo;—is provided for general
              orientation and portfolio demonstration only and does not constitute a
              legally binding offer for sale or lease.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              2. Demonstration Forms &amp; Preview Functionality
            </h2>
            <p>
              Interactive enquiry forms, newsletter inputs, and the administrative console
              on this web application operate in demonstration mode without external CRM
              or automated email delivery. To initiate a real consultation or request live
              Jaipur property availability, please contact {brand.representativeName}{' '}
              directly via phone or WhatsApp at {brand.phoneDisplay}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              3. Independent Statutory &amp; JDA / RERA Verification
            </h2>
            <p>
              While Property Junction emphasizes JDA &amp; RERA approved projects where
              applicable, statutory approvals apply only to specific verified developments
              and parcels. Prospective buyers and tenants are advised to independently
              inspect original title deeds, JDA pattas, sanctioned plans, and official
              Rajasthan RERA portal records prior to executing any agreement or payment.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              4. Availability, Pricing &amp; Jurisdiction
            </h2>
            <p>
              Real estate inventory, availability, and pricing in Jaipur are subject to
              change without notice. Final commercial terms are governed solely by written
              agreements executed between the respective buyer, seller, landlord, or
              developer under the laws of India with jurisdiction in Jaipur, Rajasthan. For
              clarifications, contact {brand.representativeName} at{' '}
              <a
                href={`tel:${brand.phoneDisplay.replace(/\s+/g, '')}`}
                className="text-[#101B2D] font-semibold underline underline-offset-4"
              >
                {brand.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
