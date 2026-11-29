'use client';

import React, { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Search } from 'lucide-react';
import { getSearchSuggestions } from '@/lib/property-utils';
import { JAIPUR_LOCALITIES } from '@/lib/seed-data';
import type { Property, PropertyCategory, PropertyPurpose } from '@/lib/types';

const CATEGORIES: Array<PropertyCategory | 'All'> = [
  'All',
  'Luxury Apartments',
  'Residential Villas',
  'Independent Houses',
  'Residential Plots',
  'Commercial Spaces',
  'Office Spaces',
];

const BUY_BUDGETS = [
  { label: 'Any Budget', value: '' },
  { label: 'Up to ₹1 Cr', value: '0-10000000' },
  { label: '₹1 Cr – ₹2.5 Cr', value: '10000000-25000000' },
  { label: '₹2.5 Cr – ₹5 Cr', value: '25000000-50000000' },
  { label: 'Above ₹5 Cr', value: '50000000-' },
];

const RENT_BUDGETS = [
  { label: 'Any Monthly Budget', value: '' },
  { label: 'Up to ₹50,000 / mo', value: '0-50000' },
  { label: '₹50,000 – ₹1.25 Lakh / mo', value: '50000-125000' },
  { label: 'Above ₹1.25 Lakh / mo', value: '125000-' },
];

export default function HeroSearchBar({ properties }: { properties: Property[] }) {
  const router = useRouter();
  const [purpose, setPurpose] = useState<PropertyPurpose>('Buy');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<PropertyCategory | 'All'>('All');
  const [budget, setBudget] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(
    () =>
      getSearchSuggestions(
        properties,
        query,
        JAIPUR_LOCALITIES.map((l) => l.name)
      ),
    [properties, query]
  );

  const budgetOptions = purpose === 'Buy' ? BUY_BUDGETS : RENT_BUDGETS;

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('purpose', purpose);
    if (query.trim()) {
      const exactLocality = JAIPUR_LOCALITIES.find(
        (l) => l.name.toLowerCase() === query.trim().toLowerCase()
      );
      if (exactLocality) {
        params.set('locality', exactLocality.name);
      } else {
        params.set('q', query.trim());
      }
    }
    if (category !== 'All') {
      params.set('category', category);
    }
    if (budget) {
      const [min, max] = budget.split('-');
      if (min) params.set('minBudget', min);
      if (max) params.set('maxBudget', max);
    }
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#101B2D]/90 backdrop-blur-md border border-white/15 p-4 sm:p-5 shadow-2xl"
    >
      {/* Purpose Tabs */}
      <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
        <div
          role="tablist"
          aria-label="Property transaction type"
          className="inline-flex items-center gap-1 bg-white/5 p-1 rounded-[2px]"
        >
          {(['Buy', 'Rent'] as PropertyPurpose[]).map((tab) => {
            const active = purpose === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setPurpose(tab);
                  setBudget('');
                }}
                className={`px-5 py-1.5 text-xs font-semibold tracking-wide transition-colors rounded-[2px] whitespace-nowrap ${
                  active
                    ? 'bg-[#C5A46D] text-[#101B2D]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {tab} Property
              </button>
            );
          })}
        </div>
        <span className="hidden md:inline text-xs text-white/60">
          Jaipur · Residential, Plots &amp; Commercial Advisory
        </span>
      </div>

      <form
        onSubmit={handleSearch}
        className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
      >
        {/* Location / Keyword Input with Smart Suggestions */}
        <div className="md:col-span-4 relative">
          <label
            htmlFor="hero-location-search"
            className="block text-[11px] font-medium tracking-wide text-white/70 mb-1.5"
          >
            Jaipur Locality or Keyword
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#C5A46D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="hero-location-search"
              type="text"
              value={query}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Vaishali Nagar, Malviya Nagar, Villa..."
              autoComplete="off"
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-white/10 border border-white/20 text-white placeholder:text-white/45 focus:outline-none focus:border-[#C5A46D] rounded-[2px]"
            />
          </div>
          {showSuggestions && suggestions.length > 0 && (
            <ul
              role="listbox"
              aria-label="Search suggestions"
              className="absolute left-0 right-0 top-full mt-1 bg-[#101B2D] border border-white/20 shadow-xl z-30 max-h-56 overflow-y-auto divide-y divide-white/10"
            >
              {suggestions.map((item) => (
                <li key={`${item.type}-${item.label}`}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      if (item.type === 'Category') {
                        setCategory(item.value as PropertyCategory);
                        setQuery('');
                      } else {
                        setQuery(item.value);
                      }
                      setShowSuggestions(false);
                    }}
                    className="w-full px-3.5 py-2.5 text-left text-xs text-white hover:bg-white/10 flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{item.label}</span>
                    <span className="text-[11px] text-[#C5A46D] shrink-0">
                      {item.type}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Property Type */}
        <div className="md:col-span-3">
          <label
            htmlFor="hero-property-type"
            className="block text-[11px] font-medium tracking-wide text-white/70 mb-1.5"
          >
            Property Type
          </label>
          <select
            id="hero-property-type"
            value={category}
            onChange={(e) => setCategory(e.target.value as PropertyCategory | 'All')}
            className="w-full px-3 py-2.5 text-sm bg-[#16243b] border border-white/20 text-white focus:outline-none focus:border-[#C5A46D] rounded-[2px]"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-[#101B2D] text-white">
                {cat === 'All' ? 'All Property Types' : cat}
              </option>
            ))}
          </select>
        </div>

        {/* Budget */}
        <div className="md:col-span-3">
          <label
            htmlFor="hero-budget"
            className="block text-[11px] font-medium tracking-wide text-white/70 mb-1.5"
          >
            Budget Range
          </label>
          <select
            id="hero-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full px-3 py-2.5 text-sm bg-[#16243b] border border-white/20 text-white focus:outline-none focus:border-[#C5A46D] rounded-[2px]"
          >
            {budgetOptions.map((opt) => (
              <option key={opt.label} value={opt.value} className="bg-[#101B2D] text-white">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C5A46D] text-[#101B2D] text-sm font-semibold hover:bg-[#d4b681] transition-colors rounded-[2px] whitespace-nowrap"
          >
            <Search className="w-4 h-4" />
            Search
          </button>
        </div>
      </form>
    </div>
  );
}
