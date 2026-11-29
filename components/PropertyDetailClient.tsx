'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bath,
  BedDouble,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Expand,
  GitCompare,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Share2,
  X,
} from 'lucide-react';
import SafeImage from './SafeImage';
import EnquiryForm from './EnquiryForm';
import JaipurMap from './JaipurMap';
import PropertyCard from './PropertyCard';
import { LUXURY_EASE } from './MotionPrimitives';
import { useSite } from './SiteContext';
import {
  buildPropertyWhatsAppMessage,
  buildWhatsAppUrl,
  formatArea,
  formatIndianCurrency,
} from '@/lib/property-utils';
import type { Property } from '@/lib/types';

export default function PropertyDetailClient({
  property,
  similarProperties,
}: {
  property: Property;
  similarProperties: Property[];
}) {
  const { isFavorite, toggleFavorite, isCompared, toggleCompare, compareIds, brandConfig } = useSite();
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [actionToast, setActionToast] = useState<string | null>(null);

  function flashAction(msg: string) {
    setActionToast(msg);
    setTimeout(() => setActionToast(null), 2400);
  }

  const saved = isFavorite(property.id);
  const compared = isCompared(property.id);

  const images = property.images.length > 0 ? property.images : ['/images/hero-jaipur-villa.jpg'];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveImage((prev) => (prev + 1) % images.length);
      if (e.key === 'ArrowLeft')
        setActiveImage((prev) => (prev - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, images.length]);

  const priceFormatted = formatIndianCurrency(property.price, property.purpose);
  const whatsappUrl = buildWhatsAppUrl(
    brandConfig.whatsappDigits,
    buildPropertyWhatsAppMessage(property)
  );

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function handleShare() {
    const shareUrl = window.location.href;
    const shareText = `${property.title} in ${property.locality}, Jaipur (${property.referenceId}) — Property Junction`;
    if (navigator.share) {
      try {
        await navigator.share({ title: property.title, text: shareText, url: shareUrl });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await handleCopyLink();
  }

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px] pb-24 lg:pb-16">
      {/* Top Breadcrumb & Quick Actions Strip */}
      <div className="bg-white border-b border-[#D9D4CA]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-[#858585] flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="hover:text-[#101B2D]">
              Home
            </Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-[#101B2D]">
              Properties
            </Link>
            <span>/</span>
            <span className="text-[#101B2D] font-medium">{property.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            {actionToast && (
              <span
                role="status"
                className="text-xs font-medium text-[#9A7A43] mr-2 hidden sm:inline"
              >
                {actionToast}
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                toggleFavorite(property.id);
                flashAction(saved ? 'Removed from saved shortlist' : 'Saved to shortlist');
              }}
              aria-pressed={saved}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors rounded-[2px] ${
                saved
                  ? 'bg-[#101B2D] text-[#C5A46D] border-[#101B2D]'
                  : 'border-[#D9D4CA] text-[#17191D] hover:border-[#101B2D]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
              {saved ? 'Saved' : 'Save'}
            </button>

            <button
              type="button"
              onClick={() => {
                if (!compared && compareIds.length >= 3) {
                  flashAction('Comparison limit reached (3 properties)');
                  return;
                }
                toggleCompare(property.id);
                flashAction(compared ? 'Removed from comparison' : 'Added to comparison');
              }}
              aria-pressed={compared}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors rounded-[2px] ${
                compared
                  ? 'bg-[#C5A46D] text-[#101B2D] border-[#C5A46D]'
                  : 'border-[#D9D4CA] text-[#17191D] hover:border-[#101B2D]'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              {compared ? 'Comparing' : 'Compare'}
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D9D4CA] text-[#17191D] hover:border-[#101B2D] transition-colors rounded-[2px]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Link Copied' : 'Copy Link'}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D9D4CA] text-[#17191D] hover:border-[#101B2D] transition-colors rounded-[2px]"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* 1. CINEMATIC GALLERY */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-8">
        <div className="relative aspect-[16/9] max-h-[600px] w-full overflow-hidden bg-[#101B2D] border border-[#D9D4CA]">
          <AnimatePresence mode="wait">
            <motion.div
              key={images[activeImage]}
              initial={{ opacity: 0.4, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="relative w-full h-full"
            >
              <SafeImage
                src={images[activeImage]}
                alt={`${property.title} view ${activeImage + 1}`}
                priority
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen photo gallery"
            className="absolute top-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 bg-[#101B2D]/85 backdrop-blur-sm text-white text-xs font-medium border border-white/20 hover:border-[#C5A46D] transition-colors rounded-[2px]"
          >
            <Expand className="w-3.5 h-3.5 text-[#C5A46D]" />
            Full Screen ({activeImage + 1}/{images.length})
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveImage((prev) => (prev - 1 + images.length) % images.length)
                }
                aria-label="Previous photograph"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#101B2D]/80 text-white border border-white/20 hover:border-[#C5A46D] inline-flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveImage((prev) => (prev + 1) % images.length)}
                aria-label="Next photograph"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#101B2D]/80 text-white border border-white/20 hover:border-[#C5A46D] inline-flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-3">
            {images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImage(idx)}
                aria-label={`View gallery image ${idx + 1}`}
                className={`relative aspect-[16/10] overflow-hidden border-2 transition-opacity ${
                  activeImage === idx
                    ? 'border-[#C5A46D] opacity-100'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <SafeImage src={img} alt={`${property.title} thumbnail ${idx + 1}`} />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* MAIN BROCHURE CONTENT + STICKY ENQUIRY */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns: Property Brochure */}
          <div className="lg:col-span-8 space-y-10">
            {/* Title, Ref ID, Price & Overview */}
            <div className="bg-white border border-[#D9D4CA] p-7 sm:p-9 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#858585]">
                <span>
                  {property.purpose} · {property.category} · {property.status}
                </span>
                <span className="tabular-nums font-medium text-[#101B2D]">
                  Ref ID: {property.referenceId}
                </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E8E3DA]">
                <div className="space-y-2">
                  <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#101B2D]">
                    {property.title}
                  </h1>
                  <p className="flex items-center gap-1.5 text-sm text-[#575757]">
                    <MapPin className="w-4 h-4 text-[#C5A46D]" />
                    {property.locality}, {property.city}, Rajasthan
                  </p>
                </div>
                <div className="md:text-right">
                  <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D] tabular-nums">
                    {priceFormatted}
                  </p>
                  {property.priceDisplayNote && (
                    <p className="text-xs text-[#9A7A43] mt-1">
                      {property.priceDisplayNote}
                    </p>
                  )}
                </div>
              </div>

              {property.isSample && (
                <div className="p-4 bg-[#F7F5F0] border border-[#D9D4CA] text-xs text-[#444] leading-relaxed">
                  <strong className="text-[#101B2D]">Illustrative Sample Portfolio:</strong>{' '}
                  This listing showcases typical specifications and advisory standards in{' '}
                  {property.locality}, Jaipur. Contact {brandConfig.representativeName} for
                  currently available, independently verified inventory.
                </div>
              )}

              {/* Key Specifications Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-2 tabular-nums">
                {property.bedrooms > 0 && (
                  <div className="space-y-1">
                    <span className="text-xs text-[#858585] flex items-center gap-1.5">
                      <BedDouble className="w-3.5 h-3.5 text-[#C5A46D]" /> Bedrooms
                    </span>
                    <p className="text-base font-semibold text-[#101B2D]">
                      {property.bedrooms} Bedrooms
                    </p>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="space-y-1">
                    <span className="text-xs text-[#858585] flex items-center gap-1.5">
                      <Bath className="w-3.5 h-3.5 text-[#C5A46D]" /> Bathrooms
                    </span>
                    <p className="text-base font-semibold text-[#101B2D]">
                      {property.bathrooms} Bathrooms
                    </p>
                  </div>
                )}
                <div className="space-y-1">
                  <span className="text-xs text-[#858585] flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-[#C5A46D]" /> Built-Up Area
                  </span>
                  <p className="text-base font-semibold text-[#101B2D]">
                    {formatArea(property.builtUpAreaSqFt)}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-[#858585]">Carpet Area</span>
                  <p className="text-base font-semibold text-[#101B2D]">
                    {formatArea(property.carpetAreaSqFt)}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-[#858585] flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#C5A46D]" /> Facing
                  </span>
                  <p className="text-base font-semibold text-[#101B2D]">
                    {property.facing}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-[#858585] flex items-center gap-1.5">
                    <Car className="w-3.5 h-3.5 text-[#C5A46D]" /> Parking
                  </span>
                  <p className="text-base font-semibold text-[#101B2D]">
                    {property.parking}
                  </p>
                </div>
              </div>
            </div>

            {/* Detailed Description & Highlights */}
            <div className="bg-white border border-[#D9D4CA] p-7 sm:p-9 space-y-6">
              <div className="space-y-3">
                <h2 className="font-editorial text-3xl font-semibold text-[#101B2D]">
                  Property Overview
                </h2>
                <p className="text-sm sm:text-base text-[#444] leading-relaxed">
                  {property.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8E3DA] text-sm">
                <div className="flex justify-between py-2 border-b border-[#F0ECE4]">
                  <span className="text-[#858585]">Furnishing</span>
                  <span className="font-medium text-[#101B2D]">{property.furnishing}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F0ECE4]">
                  <span className="text-[#858585]">Availability</span>
                  <span className="font-medium text-[#101B2D]">{property.availability}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F0ECE4]">
                  <span className="text-[#858585]">Category</span>
                  <span className="font-medium text-[#101B2D]">{property.category}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F0ECE4]">
                  <span className="text-[#858585]">Reference ID</span>
                  <span className="font-medium text-[#101B2D] tabular-nums">
                    {property.referenceId}
                  </span>
                </div>
              </div>

              {property.highlights.length > 0 && (
                <div className="pt-4 space-y-3">
                  <h3 className="font-editorial text-2xl font-semibold text-[#101B2D]">
                    Architectural Highlights
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#444]">
                    {property.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <div className="bg-white border border-[#D9D4CA] p-7 sm:p-9 space-y-5">
                <h2 className="font-editorial text-3xl font-semibold text-[#101B2D]">
                  Amenities &amp; Provisions
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-[#17191D]">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="py-3 px-4 bg-[#F7F5F0] border border-[#E8E3DA]"
                    >
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Floor Plan Schematic (When Supplied) */}
            {property.floorPlan && (
              <div className="bg-white border border-[#D9D4CA] p-7 sm:p-9 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-editorial text-3xl font-semibold text-[#101B2D]">
                    {property.floorPlan.title}
                  </h2>
                  <span className="text-xs text-[#858585] tabular-nums">
                    {property.floorPlan.totalAreaLabel}
                  </span>
                </div>

                <div className="bg-[#101B2D] p-5 sm:p-7 border border-[#101B2D]">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full max-h-[340px]"
                    role="img"
                    aria-label={property.floorPlan.title}
                  >
                    <rect
                      x="2"
                      y="3"
                      width="96"
                      height="94"
                      fill="none"
                      stroke="#C5A46D"
                      strokeWidth="0.6"
                    />
                    {property.floorPlan.rooms.map((room) => (
                      <g key={room.label}>
                        <rect
                          x={room.x}
                          y={room.y}
                          width={room.w}
                          height={room.h}
                          fill="rgba(255,255,255,0.04)"
                          stroke="rgba(255,255,255,0.35)"
                          strokeWidth="0.45"
                        />
                        <text
                          x={room.x + room.w / 2}
                          y={room.y + room.h / 2 - 1.5}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="3.1"
                          fontWeight="600"
                        >
                          {room.label}
                        </text>
                        <text
                          x={room.x + room.w / 2}
                          y={room.y + room.h / 2 + 3.2}
                          textAnchor="middle"
                          fill="#C5A46D"
                          fontSize="2.5"
                        >
                          {room.dimensions}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
                <p className="text-xs text-[#858585]">
                  Illustrative schematic layout for spatial reference. Actual sanctioned
                  drawings are shared during private consultation.
                </p>
              </div>
            )}

            {/* Location Map & Nearby Context */}
            <div className="space-y-5">
              <h2 className="font-editorial text-3xl font-semibold text-[#101B2D]">
                Location &amp; Corridor Context
              </h2>
              <JaipurMap
                highlightLocality={property.locality}
                propertyTitle={property.title}
                coordinates={property.coordinates}
              />

              {property.nearbyContext.length > 0 && (
                <div className="bg-white border border-[#D9D4CA] p-7 space-y-4">
                  <h3 className="font-editorial text-2xl font-semibold text-[#101B2D]">
                    Key Neighbourhood Connectivity
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {property.nearbyContext.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between py-2.5 border-b border-[#F0ECE4] text-sm"
                      >
                        <span className="text-[#17191D]">{item.label}</span>
                        <span className="text-xs text-[#9A7A43]">{item.category}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right 4 Columns: Sticky Desktop Enquiry Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5" id="property-enquiry">
            <div className="bg-white border border-[#D9D4CA] p-6 sm:p-7 space-y-5">
              <div className="pb-4 border-b border-[#E8E3DA] space-y-1">
                <p className="text-xs text-[#9A7A43] tracking-wide uppercase">
                  Direct Advisory
                </p>
                <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
                  Enquire About This Property
                </h2>
                <p className="text-xs text-[#575757]">
                  Consult directly with {brandConfig.representativeName} · Ref{' '}
                  {property.referenceId}
                </p>
              </div>

              <EnquiryForm
                defaultType="Property Enquiry"
                propertyRefId={property.referenceId}
                propertyTitle={property.title}
                defaultLocality={property.locality}
              />

              <div className="pt-4 border-t border-[#E8E3DA] space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#101B2D] text-white text-xs font-semibold hover:bg-[#1e2f4a] transition-colors rounded-[2px]"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A46D]" />
                  WhatsApp with Ref {property.referenceId}
                </a>
                <a
                  href={`tel:${brandConfig.phoneDisplay.replace(/\s+/g, '')}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 border border-[#D9D4CA] text-[#101B2D] text-xs font-semibold hover:border-[#101B2D] transition-colors tabular-nums rounded-[2px]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A46D]" />
                  Call {brandConfig.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <div className="mt-20 pt-14 border-t border-[#D9D4CA] space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">
                  Continue Exploring
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D] mt-1">
                  Similar Properties in Jaipur
                </h2>
              </div>
              <Link
                href="/properties"
                className="text-xs font-semibold text-[#101B2D] hover:text-[#9A7A43]"
              >
                View All Properties
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Mobile Compact Floating Action Bar (Strictly <= 56px height) */}
      <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#101B2D] border-t border-white/15 px-4 py-2.5 grid grid-cols-2 gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-2.5 bg-[#C5A46D] text-[#101B2D] text-xs font-semibold rounded-[2px]"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
        <a
          href="#property-enquiry"
          className="inline-flex items-center justify-center gap-2 py-2.5 border border-white/30 text-white text-xs font-semibold rounded-[2px]"
        >
          Enquire Now
        </a>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Full screen property image gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#101B2D]/96 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          >
            <div className="flex items-center justify-between text-white">
              <div>
                <p className="font-editorial text-xl">{property.title}</p>
                <p className="text-xs text-white/60 tabular-nums">
                  Image {activeImage + 1} of {images.length} · Use arrow keys to navigate
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close full-screen gallery"
                className="w-11 h-11 inline-flex items-center justify-center border border-white/25 text-white hover:border-[#C5A46D] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 my-4 max-w-6xl w-full mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`lb-${images[activeImage]}`}
                  initial={{ opacity: 0.3, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  className="relative w-full h-full"
                >
                  <SafeImage
                    src={images[activeImage]}
                    alt={`${property.title} full screen ${activeImage + 1}`}
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {images.length > 1 && (
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage((prev) => (prev - 1 + images.length) % images.length)
                  }
                  aria-label="Previous image"
                  className="px-4 py-2 border border-white/25 text-white text-xs hover:border-[#C5A46D] transition-colors"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage((prev) => (prev + 1) % images.length)}
                  aria-label="Next image"
                  className="px-4 py-2 border border-white/25 text-white text-xs hover:border-[#C5A46D] transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
