'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  GitCompare,
  Heart,
  MapPin,
  Maximize2,
} from 'lucide-react';
import SafeImage from './SafeImage';
import { useSite } from './SiteContext';
import { formatArea, formatIndianCurrency } from '@/lib/property-utils';
import type { Property } from '@/lib/types';

interface PropertyCardProps {
  property: Property;
  viewMode?: 'grid' | 'list';
}

export default function PropertyCard({
  property,
  viewMode = 'grid',
}: PropertyCardProps) {
  const { isFavorite, toggleFavorite, isCompared, toggleCompare, compareIds } = useSite();
  const [actionHint, setActionHint] = useState<string | null>(null);
  const saved = isFavorite(property.id);
  const compared = isCompared(property.id);

  const priceFormatted = formatIndianCurrency(property.price, property.purpose);

  function handleCompareClick() {
    if (!compared && compareIds.length >= 3) {
      setActionHint('Compare limit (3) reached');
      setTimeout(() => setActionHint(null), 2200);
      return;
    }
    toggleCompare(property.id);
    setActionHint(!compared ? 'Added to Compare' : 'Removed from Compare');
    setTimeout(() => setActionHint(null), 1800);
  }

  function handleFavoriteClick() {
    toggleFavorite(property.id);
    setActionHint(!saved ? 'Saved to Shortlist' : 'Removed from Shortlist');
    setTimeout(() => setActionHint(null), 1800);
  }

  if (viewMode === 'list') {
    return (
      <article className="group relative bg-white border border-[#D9D4CA] hover:border-[#C5A46D] hover:shadow-[0_14px_34px_rgba(16,27,45,0.08)] transition-all duration-300 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
        <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-[260px] overflow-hidden bg-[#101B2D]">
          <Link href={`/properties/${property.slug}`} className="relative block w-full h-full">
            <SafeImage
              src={property.images[0]}
              alt={`${property.title} in ${property.locality}, Jaipur`}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </Link>
          <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/65 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/95">
            <span className="tracking-wide font-medium">
              {property.purpose} · {property.status}
            </span>
            {property.isSample && (
              <span className="text-[11px] text-[#E6CFA5]">Sample Property</span>
            )}
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#858585] tracking-wide">
                  {property.category} · Ref {property.referenceId}
                </p>
                <Link href={`/properties/${property.slug}`}>
                  <h3 className="font-editorial text-2xl font-semibold text-[#101B2D] group-hover:text-[#9A7A43] transition-colors mt-1">
                    {property.title}
                  </h3>
                </Link>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={handleFavoriteClick}
                  aria-label={
                    saved
                      ? `Remove ${property.title} from favorites`
                      : `Save ${property.title} to favorites`
                  }
                  aria-pressed={saved}
                  className={`w-10 h-10 inline-flex items-center justify-center border transition-colors ${
                    saved
                      ? 'bg-[#101B2D] border-[#101B2D] text-[#C5A46D]'
                      : 'border-[#D9D4CA] text-[#17191D] hover:border-[#101B2D]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={handleCompareClick}
                  aria-label={
                    compared
                      ? `Remove ${property.title} from comparison`
                      : `Add ${property.title} to comparison`
                  }
                  aria-pressed={compared}
                  className={`w-10 h-10 inline-flex items-center justify-center border transition-colors ${
                    compared
                      ? 'bg-[#C5A46D] border-[#C5A46D] text-[#101B2D]'
                      : 'border-[#D9D4CA] text-[#17191D] hover:border-[#101B2D]'
                  }`}
                >
                  <GitCompare className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {actionHint && (
              <p className="text-[11px] font-medium text-[#9A7A43]" role="status">
                {actionHint}
              </p>
            )}

            <p className="flex items-center gap-1.5 text-sm text-[#575757]">
              <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0" />
              <span>
                {property.locality}, {property.city}
              </span>
            </p>

            <p className="text-sm text-[#575757] leading-relaxed line-clamp-2">
              {property.summary}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-[#17191D] tabular-nums">
              {property.bedrooms > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="w-4 h-4 text-[#858585]" />
                  {property.bedrooms} Bedrooms
                </span>
              )}
              {property.bathrooms > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <Bath className="w-4 h-4 text-[#858585]" />
                  {property.bathrooms} Bathrooms
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Maximize2 className="w-4 h-4 text-[#858585]" />
                {formatArea(property.builtUpAreaSqFt)}
              </span>
              <span className="text-[#858585]">{property.furnishing}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E8E3DA] flex items-center justify-between gap-4">
            <div>
              <p className="font-editorial text-2xl font-semibold text-[#101B2D] tabular-nums">
                {priceFormatted}
              </p>
              {property.priceDisplayNote && (
                <p className="text-[11px] text-[#858585]">{property.priceDisplayNote}</p>
              )}
            </div>
            <Link
              href={`/properties/${property.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#101B2D] text-white text-xs font-semibold tracking-wide hover:bg-[#1e2f4a] transition-colors whitespace-nowrap rounded-[2px]"
            >
              View Details <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative bg-white border border-[#D9D4CA] hover:border-[#C5A46D] hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(16,27,45,0.09)] transition-all duration-300 flex flex-col overflow-hidden h-full">
      {/* Subtle Top Champagne Hairline Reveal */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-[#C5A46D] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-10 pointer-events-none"
      />

      <div className="relative aspect-[4/3] overflow-hidden bg-[#101B2D]">
        <Link href={`/properties/${property.slug}`} className="relative block w-full h-full">
          <SafeImage
            src={property.images[0]}
            alt={`${property.title} in ${property.locality}, Jaipur`}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>
        <div className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/75 via-transparent to-[#101B2D]/20 pointer-events-none" />

        {/* Subtle Top-Right Actions */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            onClick={handleCompareClick}
            aria-label={
              compared
                ? `Remove ${property.title} from comparison`
                : `Add ${property.title} to comparison`
            }
            aria-pressed={compared}
            className={`w-9 h-9 inline-flex items-center justify-center backdrop-blur-sm border transition-colors ${
              compared
                ? 'bg-[#C5A46D] border-[#C5A46D] text-[#101B2D]'
                : 'bg-[#101B2D]/75 border-white/25 text-white hover:bg-[#101B2D] hover:border-[#C5A46D]'
            }`}
          >
            <GitCompare className="w-4 h-4" />
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            onClick={handleFavoriteClick}
            aria-label={
              saved
                ? `Remove ${property.title} from favorites`
                : `Save ${property.title} to favorites`
            }
            aria-pressed={saved}
            className={`w-9 h-9 inline-flex items-center justify-center backdrop-blur-sm border transition-colors ${
              saved
                ? 'bg-[#C5A46D] border-[#C5A46D] text-[#101B2D]'
                : 'bg-[#101B2D]/75 border-white/25 text-white hover:bg-[#101B2D] hover:border-[#C5A46D]'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </motion.button>
        </div>

        {/* Transient Action Feedback */}
        {actionHint && (
          <div
            role="status"
            className="absolute top-3 left-3 px-2.5 py-1 bg-[#101B2D]/90 text-[#E6CFA5] text-[11px] font-medium border border-[#C5A46D]/40 z-10"
          >
            {actionHint}
          </div>
        )}

        {/* Minimal Bottom Overlay */}
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
          <span className="text-xs font-medium tracking-wide">
            {property.purpose} · {property.status}
          </span>
          {property.isSample && (
            <span className="text-[11px] text-[#E6CFA5]">Sample Property</span>
          )}
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <p className="text-xs text-[#858585]">
            {property.category} · {property.availability}
          </p>
          <Link href={`/properties/${property.slug}`} className="block">
            <h3 className="font-editorial text-[22px] leading-snug font-semibold text-[#101B2D] group-hover:text-[#9A7A43] transition-colors">
              {property.title}
            </h3>
          </Link>
          <p className="flex items-center gap-1.5 text-sm text-[#575757]">
            <MapPin className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
            <span>
              {property.locality}, {property.city}
            </span>
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-3 border-t border-[#E8E3DA] text-xs text-[#444] tabular-nums">
            {property.bedrooms > 0 && (
              <span className="inline-flex items-center gap-1">
                <BedDouble className="w-3.5 h-3.5 text-[#858585]" />
                {property.bedrooms} Bed
              </span>
            )}
            {property.bathrooms > 0 && (
              <span className="inline-flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-[#858585]" />
                {property.bathrooms} Bath
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5 text-[#858585]" />
              {formatArea(property.builtUpAreaSqFt)}
            </span>
          </div>

          <div className="flex items-end justify-between gap-3 pt-1">
            <div>
              <p className="font-editorial text-2xl font-semibold text-[#101B2D] tabular-nums leading-none">
                {priceFormatted}
              </p>
              {property.priceDisplayNote && (
                <p className="text-[11px] text-[#858585] mt-1">{property.priceDisplayNote}</p>
              )}
            </div>
            <Link
              href={`/properties/${property.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101B2D] group-hover:text-[#9A7A43] transition-colors whitespace-nowrap py-1"
            >
              View Details{' '}
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
