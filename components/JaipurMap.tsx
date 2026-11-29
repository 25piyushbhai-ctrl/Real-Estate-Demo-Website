'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { JAIPUR_LOCALITIES } from '@/lib/seed-data';

interface JaipurMapProps {
  highlightLocality?: string;
  propertyTitle?: string;
  coordinates?: { lat: number; lng: number };
}

export default function JaipurMap({
  highlightLocality,
  propertyTitle,
  coordinates,
}: JaipurMapProps) {
  const initialSelected =
    JAIPUR_LOCALITIES.find(
      (l) => l.name.toLowerCase() === (highlightLocality ?? '').toLowerCase()
    ) ?? JAIPUR_LOCALITIES[0];

  const [activeSlug, setActiveSlug] = useState(initialSelected.slug);
  const activeLocality =
    JAIPUR_LOCALITIES.find((l) => l.slug === activeSlug) ?? initialSelected;

  const targetCoords =
    highlightLocality &&
    activeLocality.name.toLowerCase() === highlightLocality.toLowerCase() &&
    coordinates
      ? coordinates
      : activeLocality.coordinates;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${activeLocality.name}, Jaipur, Rajasthan (${targetCoords.lat},${targetCoords.lng})`
  )}`;

  return (
    <div className="bg-[#101B2D] text-white border border-white/10 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
      {/* Interactive Architectural Corridor Map */}
      <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[400px] p-6 bg-gradient-to-br from-[#101B2D] via-[#142238] to-[#0c1524] overflow-hidden">
        {/* Architectural Grid Lines & Jaipur Corridor SVG */}
        <svg
          viewBox="0 0 600 400"
          className="absolute inset-0 w-full h-full opacity-80"
          aria-hidden="true"
        >
          {/* Subtle coordinate grid */}
          <defs>
            <pattern id="jaipur-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="600" height="400" fill="url(#jaipur-grid)" />

          {/* Aravalli Ridge Contour (North-East) */}
          <path
            d="M 380 20 Q 470 55 540 130 Q 575 180 595 250"
            fill="none"
            stroke="rgba(197,164,109,0.22)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text x="452" y="52" fill="rgba(255,255,255,0.35)" fontSize="10" letterSpacing="2">
            ARAVALLI HILLS
          </text>

          {/* Major Jaipur Arterial Corridors */}
          {/* Ajmer Road (NH-48) */}
          <path
            d="M 20 240 L 180 205 L 315 165"
            fill="none"
            stroke="rgba(197,164,109,0.4)"
            strokeWidth="2"
          />
          {/* Tonk Road */}
          <path
            d="M 325 140 L 336 250 L 348 380"
            fill="none"
            stroke="rgba(197,164,109,0.4)"
            strokeWidth="2"
          />
          {/* JLN Marg & Airport Spine */}
          <path
            d="M 340 140 L 395 265 L 485 335"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
          {/* Ring Road South-West Arc */}
          <path
            d="M 65 290 Q 210 365 445 360"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />

          {/* Historic Pink City Core Reference */}
          <circle cx="325" cy="130" r="6" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.4)" />
          <text x="338" y="133" fill="rgba(255,255,255,0.5)" fontSize="10" letterSpacing="1">
            CENTRAL JAIPUR
          </text>
        </svg>

        {/* Map Header */}
        <div className="relative z-10 flex items-center justify-between text-xs text-white/70">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#C5A46D]" />
            Jaipur Real Estate Corridors
          </span>
          <span className="tabular-nums text-white/50">
            {targetCoords.lat.toFixed(4)}° N, {targetCoords.lng.toFixed(4)}° E
          </span>
        </div>

        {/* Interactive Locality Pins */}
        <div className="relative z-10 w-full h-[290px] sm:h-[330px]">
          {JAIPUR_LOCALITIES.map((loc) => {
            const isSelected = loc.slug === activeLocality.slug;
            return (
              <button
                key={loc.slug}
                type="button"
                onClick={() => setActiveSlug(loc.slug)}
                style={{
                  left: `${loc.mapPosition.x}%`,
                  top: `${loc.mapPosition.y}%`,
                }}
                aria-label={`Inspect ${loc.name} locality on Jaipur map`}
                aria-pressed={isSelected}
                className={`absolute -translate-x-1/2 -translate-y-1/2 group flex items-center gap-1.5 px-2.5 py-1.5 text-xs transition-all duration-200 border whitespace-nowrap rounded-[2px] ${
                  isSelected
                    ? 'bg-[#C5A46D] text-[#101B2D] border-[#C5A46D] font-semibold z-20 shadow-lg'
                    : 'bg-[#101B2D]/90 text-white/90 border-white/25 hover:border-[#C5A46D] z-10'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{loc.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Corridor Intelligence Panel */}
      <div className="lg:col-span-5 p-7 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10">
        <div className="space-y-4">
          <p className="text-xs text-[#C5A46D] tracking-wide">
            {activeLocality.corridor} · Jaipur, Rajasthan
          </p>
          <h3 className="font-editorial text-3xl font-semibold text-white">
            {propertyTitle &&
            highlightLocality &&
            activeLocality.name.toLowerCase() === highlightLocality.toLowerCase()
              ? `${activeLocality.name}`
              : activeLocality.name}
          </h3>
          <p className="text-xs text-white/60">{activeLocality.character}</p>
          <p className="text-sm text-white/80 leading-relaxed">
            {activeLocality.summary}
          </p>
        </div>

        <div className="space-y-4 pt-5 border-t border-white/10">
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/properties?locality=${encodeURIComponent(activeLocality.name)}`}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-[#C5A46D] text-[#101B2D] text-xs font-semibold hover:bg-[#d4b681] transition-colors rounded-[2px]"
            >
              Explore {activeLocality.name}
            </Link>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-white/25 text-white text-xs font-medium hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors rounded-[2px]"
            >
              Open in Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <p className="text-[11px] text-white/50">
            Locality pin indicates general Jaipur neighbourhood coordinates. Exact site
            location is shared during private appointment confirmation.
          </p>
        </div>
      </div>
    </div>
  );
}
