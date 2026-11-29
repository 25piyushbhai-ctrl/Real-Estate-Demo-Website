'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, GitCompare, Heart, MessageCircle, Trash2 } from 'lucide-react';
import { useSite } from './SiteContext';
import PropertyCard from './PropertyCard';
import SafeImage from './SafeImage';
import {
  buildShortlistWhatsAppMessage,
  buildWhatsAppUrl,
  formatArea,
  formatIndianCurrency,
} from '@/lib/property-utils';
import type { Property } from '@/lib/types';

export default function SavedCompareClient({
  allProperties,
}: {
  allProperties: Property[];
}) {
  const { favorites, compareIds, toggleCompare, clearCompare, brandConfig } = useSite();

  const savedProperties = allProperties.filter((p) => favorites.includes(p.id));
  const comparedProperties = allProperties.filter((p) => compareIds.includes(p.id));
  const maxBuiltUpArea =
    comparedProperties.length > 1
      ? Math.max(...comparedProperties.map((p) => p.builtUpAreaSqFt))
      : 0;
  const shortlistWhatsAppUrl = buildWhatsAppUrl(
    brandConfig.whatsappDigits,
    buildShortlistWhatsAppMessage(savedProperties)
  );

  const allUniqueAmenities = Array.from(
    new Set(comparedProperties.flatMap((p) => p.amenities))
  );

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16">
      {/* SAVED FAVORITES */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#D9D4CA]">
          <div>
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">
              Personal Shortlist
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D] mt-1 tabular-nums">
              Saved Properties ({savedProperties.length})
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {savedProperties.length > 0 && (
              <a
                href={shortlistWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#101B2D] text-white text-xs font-semibold hover:bg-[#1e2f4a] transition-colors rounded-[2px]"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C5A46D]" />
                WhatsApp Shortlist to {brandConfig.representativeName}
              </a>
            )}
            <Link
              href="/properties"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101B2D] hover:text-[#9A7A43]"
            >
              Browse More Properties <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {savedProperties.length === 0 ? (
          <div className="bg-white border border-[#D9D4CA] p-12 text-center space-y-4">
            <Heart className="w-7 h-7 text-[#C5A46D] mx-auto" />
            <h3 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              Your Saved Shortlist Is Empty
            </h3>
            <p className="text-sm text-[#575757] max-w-md mx-auto">
              Tap the heart icon on any property card to save it here for easy comparison
              and review across visits.
            </p>
            <div className="pt-2">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#101B2D] text-white text-xs font-semibold rounded-[2px]"
              >
                Explore Properties
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      {/* SIDE-BY-SIDE COMPARISON */}
      <section id="compare" className="space-y-6 pt-4">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#D9D4CA]">
          <div>
            <p className="text-xs text-[#9A7A43] tracking-[0.14em] uppercase">
              Side-by-Side Evaluation
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#101B2D] mt-1 tabular-nums">
              Property Comparison ({comparedProperties.length}/3)
            </h2>
          </div>
          {comparedProperties.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#858585] hover:text-red-700 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear Comparison
            </button>
          )}
        </div>

        {comparedProperties.length === 0 ? (
          <div className="bg-white border border-[#D9D4CA] p-12 text-center space-y-4">
            <GitCompare className="w-7 h-7 text-[#C5A46D] mx-auto" />
            <h3 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              Select Up to 3 Properties to Compare
            </h3>
            <p className="text-sm text-[#575757] max-w-md mx-auto">
              Use the compare button on property cards or detail pages to evaluate price,
              location, carpet/built-up area, configuration, and amenities side by side.
            </p>
          </div>
        ) : (
          <div className="bg-white border border-[#D9D4CA] overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#D9D4CA]">
                  <th className="p-5 w-48 text-xs font-semibold text-[#858585] uppercase tracking-wider align-top">
                    Specification
                  </th>
                  {comparedProperties.map((prop) => (
                    <th key={prop.id} className="p-5 align-top border-l border-[#E8E3DA]">
                      <div className="space-y-3">
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101B2D]">
                          <SafeImage src={prop.images[0]} alt={prop.title} />
                        </div>
                        <div>
                          <Link
                            href={`/properties/${prop.slug}`}
                            className="font-editorial text-xl font-semibold text-[#101B2D] hover:text-[#9A7A43] block"
                          >
                            {prop.title}
                          </Link>
                          <p className="text-xs text-[#858585] font-normal mt-0.5">
                            Ref {prop.referenceId}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleCompare(prop.id)}
                          className="text-xs font-medium text-red-700 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E3DA] text-sm tabular-nums">
                <tr>
                  <td className="p-4 font-medium text-[#575757] bg-[#FAF8F4]">Price</td>
                  {comparedProperties.map((p) => (
                    <td
                      key={p.id}
                      className="p-4 font-editorial text-xl font-semibold text-[#101B2D] border-l border-[#E8E3DA]"
                    >
                      {formatIndianCurrency(p.price, p.purpose)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#575757] bg-[#FAF8F4]">Location</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 border-l border-[#E8E3DA]">
                      {p.locality}, {p.city}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#575757] bg-[#FAF8F4]">Category</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 border-l border-[#E8E3DA]">
                      {p.category} ({p.purpose})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#575757] bg-[#FAF8F4]">
                    Built-Up Area
                  </td>
                  {comparedProperties.map((p) => {
                    const isLargest = maxBuiltUpArea > 0 && p.builtUpAreaSqFt === maxBuiltUpArea;
                    return (
                      <td
                        key={p.id}
                        className={`p-4 border-l border-[#E8E3DA] ${
                          isLargest ? 'bg-[#FAF6EE] font-semibold text-[#101B2D]' : ''
                        }`}
                      >
                        {formatArea(p.builtUpAreaSqFt)}
                        {isLargest && (
                          <span className="block text-[10px] font-medium text-[#9A7A43] mt-0.5">
                            Largest Floor Area
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#575757] bg-[#FAF8F4]">
                    Carpet Area
                  </td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 border-l border-[#E8E3DA]">
                      {formatArea(p.carpetAreaSqFt)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#575757] bg-[#FAF8F4]">Bedrooms</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 border-l border-[#E8E3DA]">
                      {p.bedrooms > 0 ? `${p.bedrooms} Bedrooms` : 'Not applicable'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#575757] bg-[#FAF8F4]">Bathrooms</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 border-l border-[#E8E3DA]">
                      {p.bathrooms > 0 ? `${p.bathrooms} Bathrooms` : 'Not applicable'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#575757] bg-[#FAF8F4]">Furnishing</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 border-l border-[#E8E3DA]">
                      {p.furnishing}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#575757] bg-[#FAF8F4]">
                    Availability
                  </td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 border-l border-[#E8E3DA]">
                      {p.availability}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#575757] bg-[#FAF8F4] align-top">
                    Key Amenities
                  </td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 border-l border-[#E8E3DA] align-top">
                      <ul className="space-y-1.5 text-xs">
                        {allUniqueAmenities.map((am) => {
                          const has = p.amenities.includes(am);
                          return (
                            <li
                              key={am}
                              className={`flex items-center gap-1.5 ${
                                has ? 'text-[#101B2D]' : 'text-[#bbb] line-through'
                              }`}
                            >
                              <Check
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  has ? 'text-[#C5A46D]' : 'opacity-0'
                                }`}
                              />
                              <span>{am}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
