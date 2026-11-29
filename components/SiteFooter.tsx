'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useSite } from './SiteContext';
import { buildWhatsAppUrl, sanitizeSafeUrl } from '@/lib/property-utils';

export default function SiteFooter() {
  const { brandConfig } = useSite();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#101B2D] text-white border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <Link
                href="/"
                className="font-editorial text-3xl font-semibold tracking-tight text-white"
              >
                {brandConfig.brandName}
              </Link>
              <p className="text-xs tracking-[0.14em] uppercase text-[#C5A46D] mt-1">
                {brandConfig.businessSubtitle}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              Dedicated residential and commercial real estate consultation across Jaipur,
              led by {brandConfig.representativeName}. Guided by local market insight,
              transparent documentation review, and personalised advisory.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1 text-sm text-white/80">
              <a
                href={sanitizeSafeUrl(brandConfig.instagramUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C5A46D] transition-colors"
              >
                Instagram <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={sanitizeSafeUrl(brandConfig.facebookUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C5A46D] transition-colors"
              >
                Facebook <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={sanitizeSafeUrl(brandConfig.youtubeUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C5A46D] transition-colors"
              >
                YouTube <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-editorial text-lg font-semibold text-white">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-[#C5A46D] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/properties" className="hover:text-[#C5A46D] transition-colors">
                  All Properties
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#C5A46D] transition-colors">
                  New Projects
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-[#C5A46D] transition-colors">
                  Market Insights
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C5A46D] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#C5A46D] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C5A46D] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-editorial text-lg font-semibold text-white">
              Property Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/properties?category=Luxury+Apartments"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  Luxury Apartments in Jaipur
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?category=Residential+Villas"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  Residential Villas
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?category=Independent+Houses"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  Independent Houses
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?category=Residential+Plots"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  Residential Plots
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  Commercial &amp; Office Spaces
                </Link>
              </li>
              <li>
                <Link href="/saved" className="hover:text-[#C5A46D] transition-colors">
                  Saved &amp; Compare Properties
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-editorial text-lg font-semibold text-white">
              Private Consultation
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white">{brandConfig.location}</p>
                  <p className="text-xs text-white/60 mt-0.5">
                    Representative: {brandConfig.representativeName}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <a
                  href={`tel:${brandConfig.phoneDisplay.replace(/\s+/g, '')}`}
                  className="hover:text-[#C5A46D] transition-colors tabular-nums"
                >
                  {brandConfig.phoneDisplay}
                </a>
              </div>
              {brandConfig.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C5A46D] shrink-0" />
                  <a
                    href={`mailto:${brandConfig.email}`}
                    className="hover:text-[#C5A46D] transition-colors"
                  >
                    {brandConfig.email}
                  </a>
                </div>
              )}
              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl(
                    brandConfig.whatsappDigits,
                    'Hello Property Junction (RK Reddy), I would like to schedule a property consultation in Jaipur.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold bg-[#C5A46D] text-[#101B2D] hover:bg-[#d4b681] transition-colors rounded-[2px]"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 space-y-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
            <p>
              © {year} {brandConfig.brandName}, {brandConfig.businessSubtitle}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link href="/admin" className="hover:text-white transition-colors">
                Admin Demo
              </Link>
            </div>
          </div>
          <p className="text-[11px] text-white/45 leading-relaxed">
            Illustrative listings and online forms operate in demonstration mode. For real
            Jaipur property consultations and current availability, call or WhatsApp{' '}
            {brandConfig.representativeName} directly at {brandConfig.phoneDisplay}.
          </p>
        </div>
      </div>
    </footer>
  );
}
