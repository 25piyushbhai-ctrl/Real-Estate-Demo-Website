import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Compass,
  FileCheck2,
  Handshake,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { readStore } from '@/lib/server-store';
import { JAIPUR_LOCALITIES } from '@/lib/seed-data';
import { buildWhatsAppUrl } from '@/lib/property-utils';
import SafeImage from '@/components/SafeImage';
import HeroCinematic from '@/components/HeroCinematic';
import PropertyCard from '@/components/PropertyCard';
import JaipurMap from '@/components/JaipurMap';
import ClientStoriesPlaceholder from '@/components/ClientStoriesPlaceholder';
import NewsletterSection from '@/components/NewsletterSection';
import {
  ImageReveal,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '@/components/MotionPrimitives';

export const dynamic = 'force-dynamic';

const PROPERTY_TYPES = [
  {
    name: 'Luxury Apartments',
    subtitle: 'Sky residences & boutique gated towers',
    image: '/images/luxury-apartment-jaipur.jpg',
    href: '/properties?category=Luxury+Apartments',
    span: 'lg:col-span-6',
  },
  {
    name: 'Residential Villas',
    subtitle: 'Private sandstone villas & courtyard homes',
    image: '/images/jaipur-courtyard-villa.jpg',
    href: '/properties?category=Residential+Villas',
    span: 'lg:col-span-6',
  },
  {
    name: 'Independent Houses',
    subtitle: 'Multi-generational residences on independent land',
    image: '/images/jaipur-independent-house.jpg',
    href: '/properties?category=Independent+Houses',
    span: 'lg:col-span-4',
  },
  {
    name: 'Residential Plots',
    subtitle: 'Curated township & enclave land parcels',
    image: '/images/jaipur-luxury-plot-avenue.jpg',
    href: '/properties?category=Residential+Plots',
    span: 'lg:col-span-4',
  },
  {
    name: 'Commercial Spaces',
    subtitle: 'High-street showrooms & flagship retail',
    image: '/images/jaipur-retail-showroom.jpg',
    href: '/properties?category=Commercial+Spaces',
    span: 'lg:col-span-4',
  },
  {
    name: 'Office Spaces',
    subtitle: 'Grade-A corporate floor plates & executive suites',
    image: '/images/jaipur-executive-office-interior.jpg',
    href: '/properties?category=Office+Spaces',
    span: 'lg:col-span-12',
  },
];

const TRUST_PILLARS = [
  {
    icon: Compass,
    title: 'Local Jaipur Market Knowledge',
    description:
      'Focused corridor intelligence across Vaishali Nagar, Malviya Nagar, Mansarovar, Jagatpura, Ajmer Road, and Tonk Road.',
  },
  {
    icon: Handshake,
    title: 'Personalized Property Assistance',
    description:
      'Direct one-on-one guidance led by RK Reddy from initial requirement briefing through curated site tours and closing.',
  },
  {
    icon: FileCheck2,
    title: 'Transparent Guidance',
    description:
      'Clear walkthroughs of JDA approvals, Rajasthan RERA records where applicable, and all-inclusive transaction costs.',
  },
  {
    icon: ShieldCheck,
    title: 'Residential and Commercial Consultation',
    description:
      'Objective evaluation spanning apartments, villas, independent homes, plots, corporate offices, and retail showrooms.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    number: '01.',
    title: 'Local Jaipur Market Expertise',
    body: 'First-hand familiarity with Jaipur’s micro-markets—from established blocks in Vaishali Nagar and Malviya Nagar to planned growth along Ajmer Road, Jagatpura, Mansarovar, and Tonk Road.',
  },
  {
    number: '02.',
    title: 'Personalized Property Assistance',
    body: 'Every requirement is treated individually. Rather than flooding you with irrelevant listings, we curate a focused shortlist matched to your architectural taste, budget, and timeline.',
  },
  {
    number: '03.',
    title: 'Transparent Communication',
    body: 'Straightforward conversations on pricing benchmarks, carpet versus built-up areas, statutory approvals, and neighbourhood realities—so you decide with total confidence.',
  },
  {
    number: '04.',
    title: 'Carefully Guided Property Search',
    body: 'Structured site visits, side-by-side property comparisons, and documentation checks designed to save time and eliminate guesswork.',
  },
  {
    number: '05.',
    title: 'Residential and Commercial Consultation',
    body: 'Integrated advisory spanning luxury apartments, independent villas, residential plots, corporate offices, and high-visibility retail spaces across Jaipur.',
  },
];

export default async function HomePage() {
  const store = await readStore();
  const featuredProperties = store.properties.filter((p) => p.featured).slice(0, 6);
  const displayProperties =
    featuredProperties.length > 0 ? featuredProperties : store.properties.slice(0, 6);
  const featuredProjects = store.projects.slice(0, 4);
  const recentInsights = store.insights.slice(0, 3);
  const brand = store.brandConfig;

  const whatsappDirectUrl = buildWhatsAppUrl(
    brand.whatsappDigits,
    `Hello ${brand.representativeName} (Property Junction), I would like to speak with an expert regarding property options in Jaipur.`
  );

  return (
    <div className="bg-[#F7F5F0]">
      {/* B. CINEMATIC FULL-WIDTH HERO */}
      <HeroCinematic
        properties={store.properties}
        representativeName={brand.representativeName}
        whatsappDirectUrl={whatsappDirectUrl}
      />

      {/* C. TRUST & CREDIBILITY (QUALITATIVE PILLARS — ZERO INVENTED STATS) */}
      <section id="credibility" className="bg-white border-b border-[#D9D4CA]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#E8E3DA]">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
                  <div className="space-y-3">
                    <Icon className="w-5 h-5 text-[#C5A46D]" />
                    <h2 className="font-editorial text-xl font-semibold text-[#101B2D]">
                      {pillar.title}
                    </h2>
                    <p className="text-sm text-[#575757] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* D. FEATURED PROPERTIES */}
      <section className="bg-[#F7F5F0] py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D9D4CA]">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs text-[#9A7A43] tracking-[0.16em] uppercase">
                Curated Portfolio Showcase
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#101B2D]">
                Featured Properties in Jaipur
              </h2>
              <p className="text-sm text-[#575757] leading-relaxed">
                Illustrative sample properties across Jaipur’s premier residential and
                commercial corridors. Contact our advisory desk for live verified
                availability and private site viewings.
              </p>
            </div>
            <Link
              href="/properties"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#101B2D] hover:text-[#9A7A43] transition-colors whitespace-nowrap shrink-0"
            >
              View All Listings{' '}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayProperties.map((property) => (
              <StaggerItem key={property.id}>
                <PropertyCard property={property} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* E. EXPLORE BY PROPERTY TYPE */}
      <section className="bg-white py-20 lg:py-28 border-t border-[#D9D4CA]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs text-[#9A7A43] tracking-[0.16em] uppercase">
                Asset Categories
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#101B2D]">
                Explore by Property Type
              </h2>
            </div>
            <p className="text-sm text-[#575757] max-w-md">
              From sky-high apartments and sandstone courtyard villas to plotted
              communities, flagship retail, and Grade-A corporate offices.
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {PROPERTY_TYPES.map((cat) => (
              <StaggerItem key={cat.name} className={cat.span}>
                <Link
                  href={cat.href}
                  className={`group relative block overflow-hidden bg-[#101B2D] w-full ${
                    cat.span === 'lg:col-span-12'
                      ? 'min-h-[240px] sm:min-h-[290px]'
                      : 'min-h-[270px] sm:min-h-[325px]'
                  }`}
                >
                  <SafeImage
                    src={cat.image}
                    alt={`${cat.name} in Jaipur`}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/88 via-[#101B2D]/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4 text-white">
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
                        {cat.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 mt-1">
                        {cat.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-10 h-10 border border-white/30 group-hover:bg-[#C5A46D] group-hover:border-[#C5A46D] group-hover:text-[#101B2D] transition-colors shrink-0">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* F. EXPLORE JAIPUR LOCATIONS + INTERACTIVE MAP */}
      <section className="bg-[#F7F5F0] py-20 lg:py-28 border-t border-[#D9D4CA]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs text-[#9A7A43] tracking-[0.16em] uppercase">
                Corridor Discovery
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#101B2D]">
                Explore Jaipur Localities
              </h2>
              <p className="text-sm text-[#575757] leading-relaxed">
                Explore Jaipur’s key residential and commercial micro-markets. Availability
                is confirmed on live mandate per locality.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#101B2D] hover:text-[#9A7A43] transition-colors whitespace-nowrap"
            >
              Request Locality Briefing{' '}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {JAIPUR_LOCALITIES.map((loc) => (
              <StaggerItem key={loc.slug}>
                <Link
                  href={`/properties?locality=${encodeURIComponent(loc.name)}`}
                  className="group bg-white border border-[#D9D4CA] hover:border-[#C5A46D] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(16,27,45,0.08)] transition-all duration-300 overflow-hidden flex flex-col h-full"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#101B2D]">
                    <SafeImage
                      src={loc.image}
                      alt={`${loc.name}, Jaipur real estate corridor`}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/75 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 text-xs text-white/90 tracking-wide">
                      {loc.corridor}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="font-editorial text-2xl font-semibold text-[#101B2D] group-hover:text-[#9A7A43] transition-colors">
                        {loc.name}
                      </h3>
                      <p className="text-xs text-[#9A7A43]">{loc.character}</p>
                      <p className="text-sm text-[#575757] leading-relaxed">
                        {loc.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101B2D] group-hover:text-[#9A7A43] transition-colors pt-2">
                      Explore {loc.name}{' '}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal>
            <JaipurMap />
          </Reveal>
        </div>
      </section>

      {/* G. WHY CHOOSE PROPERTY JUNCTION (DEEP MIDNIGHT NAVY EDITORIAL SECTION) */}
      <section className="bg-[#101B2D] text-white py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <p className="text-xs text-[#C5A46D] tracking-[0.16em] uppercase">
                The Property Junction Standard
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-white leading-tight">
                Real Estate Advisory Built on Clarity and Discretion
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Buying or leasing property is a consequential capital decision. Led by{' '}
                {brand.representativeName}, Property Junction replaces noisy brokerage
                practices with calm, research-led representation across Jaipur.
              </p>
              <ImageReveal className="relative aspect-[4/3] overflow-hidden border border-white/10 mt-6">
                <SafeImage
                  src="/images/jaipur-luxury-interior.jpg"
                  alt="Architectural minimalist interior lounge representing Property Junction advisory standard"
                />
              </ImageReveal>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#C5A46D] hover:text-white transition-colors"
                >
                  Meet {brand.representativeName} &amp; Our Philosophy{' '}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <Reveal key={item.number} className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-2">
                    <span className="font-editorial text-3xl text-[#C5A46D] tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-editorial text-2xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. PREMIUM PROJECTS SHOWCASE */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D9D4CA]">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs text-[#9A7A43] tracking-[0.16em] uppercase">
                Development Showcase
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#101B2D]">
                Curated Residential &amp; Commercial Projects
              </h2>
              <p className="text-sm text-[#575757] leading-relaxed">
                Illustrative project typologies across Jaipur. For active mandates, we
                prioritize verified JDA &amp; RERA approved projects and review official
                approvals per project before client booking.
              </p>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#101B2D] hover:text-[#9A7A43] transition-colors whitespace-nowrap"
            >
              Explore All Projects{' '}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
            {featuredProjects.map((project) => (
              <StaggerItem key={project.id}>
                <article className="group bg-[#F7F5F0] border border-[#D9D4CA] hover:border-[#C5A46D] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#101B2D]">
                    <SafeImage
                      src={project.image}
                      alt={`${project.name} in ${project.locality}`}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs text-white/95">
                      <span>{project.category}</span>
                      {project.isSample && (
                        <span className="text-[#E6CFA5]">Illustrative Concept</span>
                      )}
                    </div>
                  </div>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <p className="flex items-center gap-1.5 text-xs text-[#858585]">
                        <MapPin className="w-3.5 h-3.5 text-[#C5A46D]" />
                        {project.locality} · {project.configuration}
                      </p>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#101B2D]">
                        {project.name}
                      </h3>
                      <p className="text-xs text-[#575757]">{project.developerNote}</p>
                      <p className="text-sm text-[#444] leading-relaxed pt-1">
                        {project.summary}
                      </p>
                      <p className="text-xs text-[#101B2D] bg-white border border-[#E8E3DA] p-3 leading-relaxed">
                        <Building2 className="w-3.5 h-3.5 text-[#C5A46D] inline mr-1.5 -mt-0.5" />
                        {project.approvalNote}
                      </p>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/projects#${project.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#101B2D] text-white text-xs font-semibold hover:bg-[#1e2f4a] transition-colors rounded-[2px]"
                      >
                        Explore Project <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* I. CLIENT TESTIMONIALS (HONEST PLACEHOLDER) */}
      <ClientStoriesPlaceholder />

      {/* EDITORIAL INSIGHTS PREVIEW */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D9D4CA]">
            <div className="space-y-2">
              <p className="text-xs text-[#9A7A43] tracking-[0.16em] uppercase">
                Jaipur Property Journal
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D]">
                Insights, Guides &amp; Legal Clarity
              </h2>
            </div>
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#101B2D] hover:text-[#9A7A43] transition-colors whitespace-nowrap"
            >
              Read All Insights{' '}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {recentInsights.map((article) => (
              <StaggerItem key={article.id}>
                <article className="group flex flex-col border border-[#D9D4CA] bg-[#F7F5F0] hover:border-[#C5A46D] hover:-translate-y-1 transition-all duration-300 h-full">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="relative aspect-[16/10] overflow-hidden bg-[#101B2D] block"
                  >
                    <SafeImage
                      src={article.coverImage}
                      alt={article.title}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <p className="text-xs text-[#858585]">
                        {article.category} · {article.readTimeMinutes} min read
                      </p>
                      <Link href={`/insights/${article.slug}`}>
                        <h3 className="font-editorial text-2xl font-semibold text-[#101B2D] group-hover:text-[#9A7A43] transition-colors leading-snug">
                          {article.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-[#575757] leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                    <Link
                      href={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101B2D] group-hover:text-[#9A7A43] transition-colors pt-2"
                    >
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* J. PREMIUM CALL TO ACTION */}
      <section className="relative bg-[#101B2D] text-white py-24 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <SafeImage
            src="/images/jaipur-editorial-skyline.jpg"
            alt="Golden hour panoramic view of modern Jaipur residential skyline and Aravalli hills"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#101B2D] via-[#101B2D]/88 to-[#101B2D]/78" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 text-center">
          <Reveal className="max-w-2xl mx-auto space-y-6">
            <p className="text-xs text-[#C5A46D] tracking-[0.18em] uppercase">
              Private Consultation · {brand.location}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight">
              Your Next Property Decision Starts Here.
            </h2>
            <p className="text-base text-white/80 leading-relaxed">
              Let’s find a property that matches your vision, requirements, and goals.
              Speak directly with {brand.representativeName} at {brand.phoneDisplay}.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <Link
                href="/properties"
                className="px-7 py-3.5 bg-[#C5A46D] text-[#101B2D] text-sm font-semibold hover:bg-[#d4b681] transition-colors rounded-[2px]"
              >
                Find Your Property
              </Link>
              <Link
                href="/contact"
                className="px-7 py-3.5 border border-white/35 text-white text-sm font-semibold hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors rounded-[2px]"
              >
                Contact Our Team
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}
