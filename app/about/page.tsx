import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';
import { readStore } from '@/lib/server-store';
import { buildWhatsAppUrl } from '@/lib/property-utils';
import SafeImage from '@/components/SafeImage';
import { ImageReveal, Reveal } from '@/components/MotionPrimitives';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About Property Junction & RK Reddy — Jaipur Real Estate Advisory',
  description:
    'Learn about Property Junction, Jaipur Real Estate led by RK Reddy. Discover our vision, mission, transparent consultation philosophy, and local market expertise.',
};

export default async function AboutPage() {
  const store = await readStore();
  const brand = store.brandConfig;

  const whatsappUrl = buildWhatsAppUrl(
    brand.whatsappDigits,
    `Hello ${brand.representativeName}, I would like to connect with Property Junction regarding real estate advisory in Jaipur.`
  );

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      {/* Architectural Skyline Hero Header */}
      <section className="relative bg-[#101B2D] text-white py-16 lg:py-22 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <SafeImage
            src="/images/jaipur-editorial-skyline.jpg"
            alt="Panoramic golden hour view of Jaipur residential skyline and Aravalli hills"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#101B2D] via-[#101B2D]/90 to-[#101B2D]/70" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60 flex items-center gap-2">
            <Link href="/" className="hover:text-[#C5A46D]">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/90">About Us</span>
          </nav>
          <p className="text-xs text-[#C5A46D] tracking-[0.16em] uppercase">
            About {brand.brandName} · Jaipur, Rajasthan
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-white max-w-3xl leading-[1.08]">
            Thoughtful Real Estate Representation in the Heart of Rajasthan
          </h1>
          <p className="text-base text-white/80 max-w-2xl leading-relaxed">
            Property Junction is a Jaipur-focused real estate advisory dedicated to
            helping homeowners, families, business owners, and investors make confident,
            well-documented property decisions.
          </p>
        </div>
      </section>

      {/* Brand Introduction & Architectural Image */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <Reveal className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">
              Our Identity
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D]">
              More Than Brokerage—A Calm, Transparent Partnership
            </h2>
            <p className="text-sm sm:text-base text-[#444] leading-relaxed">
              Jaipur is undergoing a generational transformation—from established sandstone
              neighbourhoods in Vaishali Nagar and Malviya Nagar to planned corridors along
              Mansarovar, Jagatpura, Ajmer Road, and Tonk Road. Navigating this growth
              requires grounded local insight rather than high-pressure sales scripts.
            </p>
            <p className="text-sm sm:text-base text-[#444] leading-relaxed">
              At Property Junction, every client engagement is structured around three
              non-negotiables: listening carefully to your requirements, verifying
              statutory documentation honestly, and representing your long-term interests
              at every step of negotiation and closing.
            </p>
            <blockquote className="pt-4 border-t border-[#D9D4CA]">
              <p className="font-editorial text-2xl italic text-[#101B2D] leading-snug">
                &ldquo;A sound property decision never relies on urgency. It relies on
                clear paperwork, honest corridor context, and patience.&rdquo;
              </p>
              <footer className="text-xs text-[#9A7A43] mt-2 tracking-wide uppercase">
                — {brand.representativeName}, {brand.brandName}
              </footer>
            </blockquote>
          </Reveal>
          <ImageReveal className="lg:col-span-6 relative min-h-[340px] lg:h-full bg-[#101B2D] border border-[#D9D4CA] overflow-hidden">
            <SafeImage
              src="/images/jaipur-independent-house.jpg"
              alt="Contemporary sandstone and stucco architecture in Jaipur"
            />
          </ImageReveal>
        </div>
      </section>

      {/* Vision, Mission, Philosophy */}
      <section className="bg-white border-y border-[#D9D4CA] py-16 lg:py-20">
        <Reveal className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-[#E8E3DA]">
          <div className="md:pr-8 space-y-3">
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">01. Vision</p>
            <h3 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              Setting a Trusted Benchmark in Jaipur Real Estate
            </h3>
            <p className="text-sm text-[#575757] leading-relaxed">
              To be recognized across Jaipur as the preferred advisory partner for
              discerning buyers, tenants, and investors who value integrity, precision, and
              architectural quality.
            </p>
          </div>

          <div className="md:px-8 space-y-3">
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">02. Mission</p>
            <h3 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              Clarity Before Every Commitment
            </h3>
            <p className="text-sm text-[#575757] leading-relaxed">
              To simplify residential and commercial property acquisition through curated
              shortlisting, honest corridor comparisons, and disciplined JDA &amp; RERA
              approval checks on applicable projects.
            </p>
          </div>

          <div className="md:pl-8 space-y-3">
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">
              03. Philosophy
            </p>
            <h3 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              Relationships Over Transactions
            </h3>
            <p className="text-sm text-[#575757] leading-relaxed">
              We would rather advise a client to pause on an unsuitable listing than rush a
              closing. Our reputation rests on long-term client trust and word-of-mouth
              referrals across Jaipur.
            </p>
          </div>
        </Reveal>
      </section>

      {/* RK Reddy Leadership Profile */}
      <section className="bg-[#101B2D] text-white py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ImageReveal className="lg:col-span-5 relative aspect-[4/3] lg:aspect-[4/5] bg-[#17263f] border border-white/15 overflow-hidden">
            <SafeImage
              src="/images/jaipur-luxury-interior.jpg"
              alt="Architectural residential interior curated by Property Junction Jaipur"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6 right-6">
              <p className="font-editorial text-3xl font-semibold text-white">
                {brand.representativeName}
              </p>
              <p className="text-xs text-[#C5A46D] mt-1">{brand.representativeRole}</p>
            </div>
          </ImageReveal>

          <Reveal className="lg:col-span-7 space-y-6">
            <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
              Leadership &amp; Direct Representation
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-white leading-tight">
              Led Personally by {brand.representativeName}
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              As the driving voice behind Property Junction, {brand.representativeName}{' '}
              works directly with families, NRI buyers, and commercial decision-makers
              exploring Jaipur’s residential and business landscapes. Clients appreciate
              having a single, accountable advisor who understands both the micro-geography
              of Jaipur and the legal diligence behind every property type.
            </p>
            <ul className="space-y-3 pt-2 text-sm text-white/85">
              {[
                'Direct, accountable consultation without layers of junior call-centre handoffs',
                'Grounded walkthroughs of Jaipur localities, road connectivity, and future civic growth',
                'Emphasis on verified JDA & RERA approved projects where applicable',
                'Discreet assistance for buying, leasing, selling, and commercial mandates',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C5A46D] text-[#101B2D] text-xs font-semibold hover:bg-[#d4b681] transition-colors rounded-[2px]"
              >
                <MessageCircle className="w-4 h-4" /> Connect on WhatsApp
              </a>
              <a
                href={`tel:${brand.phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white text-xs font-semibold hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors tabular-nums rounded-[2px]"
              >
                <Phone className="w-4 h-4" /> {brand.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 text-center space-y-5">
        <Reveal className="space-y-5">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D]">
            Ready to Begin Your Jaipur Property Search?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#101B2D] text-white text-xs font-semibold hover:bg-[#1e2f4a] transition-colors rounded-[2px]"
            >
              Explore Properties <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#101B2D] text-[#101B2D] text-xs font-semibold hover:bg-[#101B2D] hover:text-white transition-colors rounded-[2px]"
            >
              Contact Our Team
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
