import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { readStore } from '@/lib/server-store';
import { buildWhatsAppUrl, sanitizeSafeUrl } from '@/lib/property-utils';
import ContactTabsClient from '@/components/ContactTabsClient';
import JaipurMap from '@/components/JaipurMap';
import { Reveal } from '@/components/MotionPrimitives';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact Property Junction, Jaipur — Speak With RK Reddy',
  description:
    'Reach Property Junction in Jaipur, Rajasthan via phone or WhatsApp (+91 93525 21379) for residential, commercial, buying, renting, or selling property consultations.',
};

export default async function ContactPage() {
  const store = await readStore();
  const brand = store.brandConfig;

  const whatsappUrl = buildWhatsAppUrl(
    brand.whatsappDigits,
    `Hello ${brand.representativeName} (Property Junction), I would like to schedule a consultation regarding real estate in Jaipur.`
  );

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      <section className="bg-[#101B2D] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">Contact Us</span>
          </nav>
          <p className="text-xs text-[#C5A46D] tracking-[0.16em] uppercase">
            Direct Consultation Desk
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Contact Property Junction
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
            Connect directly with {brand.representativeName} via phone or WhatsApp for
            real buying, renting, selling, or commercial advisory across Jaipur, or test
            the interactive consultation brief forms below.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details Column */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="bg-[#101B2D] text-white p-7 sm:p-8 space-y-6 border border-[#101B2D]">
              <div>
                <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
                  Direct Live Contact
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-white mt-1">
                  {brand.brandName}
                </h2>
                <p className="text-xs text-white/70 mt-1">
                  {brand.businessSubtitle} · {brand.representativeName}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-white/60">Phone &amp; WhatsApp</p>
                    <a
                      href={`tel:${brand.phoneDisplay.replace(/\s+/g, '')}`}
                      className="text-base font-semibold text-white hover:text-[#C5A46D] transition-colors tabular-nums"
                    >
                      {brand.phoneDisplay}
                    </a>
                  </div>
                </div>

                {brand.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-white/60">Email</p>
                      <a
                        href={`mailto:${brand.email}`}
                        className="text-sm font-medium text-white hover:text-[#C5A46D]"
                      >
                        {brand.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-white/60">Location</p>
                    <p className="text-sm font-medium text-white">{brand.location}</p>
                    <p className="text-xs text-white/65 mt-1 leading-relaxed">
                      {brand.officeAddressNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 bg-[#C5A46D] text-[#101B2D] text-xs font-semibold hover:bg-[#d4b681] transition-colors rounded-[2px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Start WhatsApp Conversation
                </a>
                <a
                  href={`tel:${brand.phoneDisplay.replace(/\s+/g, '')}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 border border-white/25 text-white text-xs font-semibold hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors tabular-nums rounded-[2px]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A46D]" />
                  Call {brand.phoneDisplay}
                </a>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs text-white/60 mb-3">Official Social Channels</p>
                <div className="flex flex-wrap gap-5 text-xs text-white/85">
                  <a
                    href={sanitizeSafeUrl(brand.instagramUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#C5A46D]"
                  >
                    Instagram <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={sanitizeSafeUrl(brand.facebookUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#C5A46D]"
                  >
                    Facebook <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={sanitizeSafeUrl(brand.youtubeUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#C5A46D]"
                  >
                    YouTube <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Multi-Purpose Lead Form Tabs */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactTabsClient />
          </Reveal>
        </div>

        {/* Jaipur Coverage Map */}
        <Reveal className="mt-14 space-y-4">
          <h2 className="font-editorial text-3xl font-semibold text-[#101B2D]">
            Jaipur Advisory Coverage Map
          </h2>
          <JaipurMap />
        </Reveal>
      </section>
    </div>
  );
}
