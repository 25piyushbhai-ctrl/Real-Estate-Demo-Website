'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import PropertyCard from './PropertyCard';
import { LUXURY_EASE } from './MotionPrimitives';
import {
  buildFilterQueryString,
  filterAndSortProperties,
  getSearchSuggestions,
} from '@/lib/property-utils';
import { JAIPUR_LOCALITIES } from '@/lib/seed-data';
import type {
  FurnishingStatus,
  Property,
  PropertyAvailability,
  PropertyCategory,
  PropertyFilterParams,
  PropertyPurpose,
} from '@/lib/types';

interface PropertyListingClientProps {
  initialProperties: Property[];
  lockedPurpose?: PropertyPurpose;
  lockedCategories?: PropertyCategory[];
  initialFilters?: Partial<PropertyFilterParams>;
  pageHeading?: string;
  pageSubheading?: string;
}

const ALL_CATEGORIES: Array<PropertyCategory | 'All'> = [
  'All',
  'Luxury Apartments',
  'Residential Villas',
  'Independent Houses',
  'Residential Plots',
  'Commercial Spaces',
  'Office Spaces',
];

const FURNISHING_OPTIONS: Array<FurnishingStatus | 'All'> = [
  'All',
  'Fully Furnished',
  'Semi-Furnished',
  'Unfurnished',
  'Warm Shell',
];

const AVAILABILITY_OPTIONS: Array<PropertyAvailability | 'All'> = [
  'All',
  'Ready to Move',
  'Under Construction',
  'Available for Lease',
  'Upcoming',
];

export default function PropertyListingClient({
  initialProperties,
  lockedPurpose,
  lockedCategories,
  initialFilters = {},
}: PropertyListingClientProps) {
  const [purpose, setPurpose] = useState<PropertyPurpose | 'All'>(
    lockedPurpose ?? initialFilters.purpose ?? 'All'
  );
  const [query, setQuery] = useState(initialFilters.query ?? '');
  const [locality, setLocality] = useState(initialFilters.locality ?? 'All');
  const [category, setCategory] = useState<PropertyCategory | 'All'>(
    initialFilters.category ?? 'All'
  );
  const [minBudget, setMinBudget] = useState(
    initialFilters.minBudget ? String(initialFilters.minBudget) : ''
  );
  const [maxBudget, setMaxBudget] = useState(
    initialFilters.maxBudget ? String(initialFilters.maxBudget) : ''
  );
  const [bedrooms, setBedrooms] = useState<number>(initialFilters.bedrooms ?? 0);
  const [bathrooms, setBathrooms] = useState<number>(initialFilters.bathrooms ?? 0);
  const [minArea, setMinArea] = useState(
    initialFilters.minArea ? String(initialFilters.minArea) : ''
  );
  const [maxArea, setMaxArea] = useState(
    initialFilters.maxArea ? String(initialFilters.maxArea) : ''
  );
  const [furnishing, setFurnishing] = useState<FurnishingStatus | 'All'>(
    initialFilters.furnishing ?? 'All'
  );
  const [availability, setAvailability] = useState<PropertyAvailability | 'All'>(
    initialFilters.availability ?? 'All'
  );
  const [sortBy, setSortBy] = useState<
    'newest' | 'price-asc' | 'price-desc' | 'popular'
  >(initialFilters.sortBy ?? 'newest');

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(6);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const scopedProperties = useMemo(() => {
    if (!lockedCategories || lockedCategories.length === 0) return initialProperties;
    return initialProperties.filter((p) => lockedCategories.includes(p.category));
  }, [initialProperties, lockedCategories]);

  const localityOptions = useMemo(() => {
    const names = new Set([
      ...JAIPUR_LOCALITIES.map((l) => l.name),
      ...scopedProperties.map((p) => p.locality),
    ]);
    return ['All', ...Array.from(names)];
  }, [scopedProperties]);

  const availableCategories = useMemo(() => {
    if (lockedCategories && lockedCategories.length > 0) {
      return ['All', ...lockedCategories] as Array<PropertyCategory | 'All'>;
    }
    return ALL_CATEGORIES;
  }, [lockedCategories]);

  const suggestions = useMemo(
    () =>
      getSearchSuggestions(
        scopedProperties,
        query,
        JAIPUR_LOCALITIES.map((l) => l.name)
      ),
    [scopedProperties, query]
  );

  const hasMountedRef = useRef(false);

  const filtered = useMemo(() => {
    return filterAndSortProperties(scopedProperties, {
      purpose: lockedPurpose ?? purpose,
      query,
      locality: locality === 'All' ? '' : locality,
      category,
      minBudget: minBudget ? Number(minBudget) : null,
      maxBudget: maxBudget ? Number(maxBudget) : null,
      bedrooms: bedrooms || null,
      bathrooms: bathrooms || null,
      minArea: minArea ? Number(minArea) : null,
      maxArea: maxArea ? Number(maxArea) : null,
      furnishing,
      availability,
      sortBy,
    });
  }, [
    scopedProperties,
    lockedPurpose,
    purpose,
    query,
    locality,
    category,
    minBudget,
    maxBudget,
    bedrooms,
    bathrooms,
    minArea,
    maxArea,
    furnishing,
    availability,
    sortBy,
  ]);

  // Synchronize active filters into the URL query string for bookmarking/sharing
  const serializedQuery = useMemo(
    () =>
      buildFilterQueryString(
        {
          purpose: lockedPurpose ?? purpose,
          query,
          locality,
          category,
          minBudget: minBudget ? Number(minBudget) : null,
          maxBudget: maxBudget ? Number(maxBudget) : null,
          bedrooms: bedrooms || null,
          bathrooms: bathrooms || null,
          minArea: minArea ? Number(minArea) : null,
          maxArea: maxArea ? Number(maxArea) : null,
          furnishing,
          availability,
          sortBy,
        },
        lockedPurpose
      ),
    [
      lockedPurpose,
      purpose,
      query,
      locality,
      category,
      minBudget,
      maxBudget,
      bedrooms,
      bathrooms,
      minArea,
      maxArea,
      furnishing,
      availability,
      sortBy,
    ]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const basePath = window.location.pathname;
    const nextUrl = serializedQuery ? `${basePath}?${serializedQuery}` : basePath;
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [serializedQuery]);

  // Sync active filters into browser URL without triggering full navigation reloads
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const qs = buildFilterQueryString(
      {
        purpose: lockedPurpose ?? purpose,
        query,
        locality,
        category,
        minBudget: minBudget ? Number(minBudget) : null,
        maxBudget: maxBudget ? Number(maxBudget) : null,
        bedrooms: bedrooms || null,
        bathrooms: bathrooms || null,
        minArea: minArea ? Number(minArea) : null,
        maxArea: maxArea ? Number(maxArea) : null,
        furnishing,
        availability,
        sortBy,
      },
      lockedPurpose
    );
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [
    lockedPurpose,
    purpose,
    query,
    locality,
    category,
    minBudget,
    maxBudget,
    bedrooms,
    bathrooms,
    minArea,
    maxArea,
    furnishing,
    availability,
    sortBy,
  ]);

  const activeFilters = useMemo(() => {
    const list: { label: string; clear: () => void }[] = [];
    if (!lockedPurpose && purpose !== 'All') {
      list.push({ label: `Purpose: ${purpose}`, clear: () => setPurpose('All') });
    }
    if (query.trim()) {
      list.push({ label: `Search: "${query.trim()}"`, clear: () => setQuery('') });
    }
    if (locality !== 'All') {
      list.push({ label: `Locality: ${locality}`, clear: () => setLocality('All') });
    }
    if (category !== 'All') {
      list.push({ label: `Type: ${category}`, clear: () => setCategory('All') });
    }
    if (minBudget) {
      list.push({ label: `Min Budget: ₹${Number(minBudget).toLocaleString('en-IN')}`, clear: () => setMinBudget('') });
    }
    if (maxBudget) {
      list.push({ label: `Max Budget: ₹${Number(maxBudget).toLocaleString('en-IN')}`, clear: () => setMaxBudget('') });
    }
    if (bedrooms > 0) {
      list.push({ label: `${bedrooms}+ Beds`, clear: () => setBedrooms(0) });
    }
    if (bathrooms > 0) {
      list.push({ label: `${bathrooms}+ Baths`, clear: () => setBathrooms(0) });
    }
    if (minArea) {
      list.push({ label: `Min Area: ${minArea} sq.ft.`, clear: () => setMinArea('') });
    }
    if (maxArea) {
      list.push({ label: `Max Area: ${maxArea} sq.ft.`, clear: () => setMaxArea('') });
    }
    if (furnishing !== 'All') {
      list.push({ label: `Furnishing: ${furnishing}`, clear: () => setFurnishing('All') });
    }
    if (availability !== 'All') {
      list.push({ label: `Status: ${availability}`, clear: () => setAvailability('All') });
    }
    return list;
  }, [
    lockedPurpose,
    purpose,
    query,
    locality,
    category,
    minBudget,
    maxBudget,
    bedrooms,
    bathrooms,
    minArea,
    maxArea,
    furnishing,
    availability,
  ]);

  function clearAllFilters() {
    if (!lockedPurpose) setPurpose('All');
    setQuery('');
    setLocality('All');
    setCategory('All');
    setMinBudget('');
    setMaxBudget('');
    setBedrooms(0);
    setBathrooms(0);
    setMinArea('');
    setMaxArea('');
    setFurnishing('All');
    setAvailability('All');
    setVisibleCount(6);
  }

  const displayed = filtered.slice(0, visibleCount);

  const FilterFields = (
    <div className="space-y-5">
      {/* Buy / Rent */}
      {!lockedPurpose && (
        <div>
          <span className="block text-xs font-semibold text-[#101B2D] mb-2">
            Transaction Type
          </span>
          <div className="grid grid-cols-3 gap-1 p-1 bg-[#F7F5F0] border border-[#D9D4CA]">
            {(['All', 'Buy', 'Rent'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPurpose(item)}
                className={`py-2 text-xs font-semibold transition-colors rounded-[2px] ${
                  purpose === item
                    ? 'bg-[#101B2D] text-white'
                    : 'text-[#575757] hover:text-[#101B2D]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Keyword Search with Suggestions */}
      <div className="relative">
        <label
          htmlFor="filter-keyword"
          className="block text-xs font-semibold text-[#101B2D] mb-1.5"
        >
          Search by Location or Ref ID
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#858585] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="filter-keyword"
            type="text"
            value={query}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Vaishali Nagar, PJ-SAMPLE..."
            className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] focus:outline-none focus:border-[#101B2D] focus:bg-white rounded-[2px]"
          />
        </div>
        {showSuggestions && query.trim().length > 0 && suggestions.length > 0 && (
          <ul className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#D9D4CA] shadow-lg z-20 max-h-48 overflow-y-auto divide-y divide-[#F0ECE4]">
            {suggestions.map((s) => (
              <li key={`${s.type}-${s.label}`}>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    if (s.type === 'Locality') {
                      setLocality(s.value);
                      setQuery('');
                    } else if (s.type === 'Category') {
                      setCategory(s.value as PropertyCategory);
                      setQuery('');
                    } else {
                      setQuery(s.value);
                    }
                    setShowSuggestions(false);
                  }}
                  className="w-full px-3 py-2 text-left text-xs text-[#17191D] hover:bg-[#F7F5F0] flex items-center justify-between"
                >
                  <span className="truncate">{s.label}</span>
                  <span className="text-[11px] text-[#9A7A43] shrink-0">{s.type}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Jaipur Locality */}
      <div>
        <label
          htmlFor="filter-locality"
          className="block text-xs font-semibold text-[#101B2D] mb-1.5"
        >
          Jaipur Locality
        </label>
        <select
          id="filter-locality"
          value={locality}
          onChange={(e) => setLocality(e.target.value)}
          className="w-full px-3 py-2.5 text-sm bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] focus:outline-none focus:border-[#101B2D] rounded-[2px]"
        >
          {localityOptions.map((loc) => (
            <option key={loc} value={loc}>
              {loc === 'All' ? 'All Jaipur Localities' : loc}
            </option>
          ))}
        </select>
      </div>

      {/* Property Category */}
      <div>
        <label
          htmlFor="filter-category"
          className="block text-xs font-semibold text-[#101B2D] mb-1.5"
        >
          Property Category
        </label>
        <select
          id="filter-category"
          value={category}
          onChange={(e) => setCategory(e.target.value as PropertyCategory | 'All')}
          className="w-full px-3 py-2.5 text-sm bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] focus:outline-none focus:border-[#101B2D] rounded-[2px]"
        >
          {availableCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      {/* Budget Range */}
      <div>
        <span className="block text-xs font-semibold text-[#101B2D] mb-1.5">
          Budget (INR)
        </span>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            aria-label="Minimum budget in INR"
            value={minBudget}
            onChange={(e) => setMinBudget(e.target.value)}
            placeholder="Min ₹"
            className="w-full px-3 py-2 text-xs bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] focus:outline-none focus:border-[#101B2D] tabular-nums rounded-[2px]"
          />
          <input
            type="number"
            min={0}
            aria-label="Maximum budget in INR"
            value={maxBudget}
            onChange={(e) => setMaxBudget(e.target.value)}
            placeholder="Max ₹"
            className="w-full px-3 py-2 text-xs bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] focus:outline-none focus:border-[#101B2D] tabular-nums rounded-[2px]"
          />
        </div>
      </div>

      {/* Bedrooms & Bathrooms */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="filter-bedrooms"
            className="block text-xs font-semibold text-[#101B2D] mb-1.5"
          >
            Min Bedrooms
          </label>
          <select
            id="filter-bedrooms"
            value={bedrooms}
            onChange={(e) => setBedrooms(Number(e.target.value))}
            className="w-full px-3 py-2 text-xs bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] rounded-[2px]"
          >
            <option value={0}>Any</option>
            <option value={2}>2+ BHK</option>
            <option value={3}>3+ BHK</option>
            <option value={4}>4+ BHK</option>
            <option value={5}>5+ BHK</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="filter-bathrooms"
            className="block text-xs font-semibold text-[#101B2D] mb-1.5"
          >
            Min Bathrooms
          </label>
          <select
            id="filter-bathrooms"
            value={bathrooms}
            onChange={(e) => setBathrooms(Number(e.target.value))}
            className="w-full px-3 py-2 text-xs bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] rounded-[2px]"
          >
            <option value={0}>Any</option>
            <option value={2}>2+</option>
            <option value={3}>3+</option>
            <option value={4}>4+</option>
            <option value={5}>5+</option>
          </select>
        </div>
      </div>

      {/* Area Range */}
      <div>
        <span className="block text-xs font-semibold text-[#101B2D] mb-1.5">
          Built-Up Area (sq. ft.)
        </span>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            aria-label="Minimum built-up area in square feet"
            value={minArea}
            onChange={(e) => setMinArea(e.target.value)}
            placeholder="Min sq.ft."
            className="w-full px-3 py-2 text-xs bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] tabular-nums rounded-[2px]"
          />
          <input
            type="number"
            min={0}
            aria-label="Maximum built-up area in square feet"
            value={maxArea}
            onChange={(e) => setMaxArea(e.target.value)}
            placeholder="Max sq.ft."
            className="w-full px-3 py-2 text-xs bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] tabular-nums rounded-[2px]"
          />
        </div>
      </div>

      {/* Furnishing */}
      <div>
        <label
          htmlFor="filter-furnishing"
          className="block text-xs font-semibold text-[#101B2D] mb-1.5"
        >
          Furnishing Status
        </label>
        <select
          id="filter-furnishing"
          value={furnishing}
          onChange={(e) => setFurnishing(e.target.value as FurnishingStatus | 'All')}
          className="w-full px-3 py-2.5 text-sm bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] rounded-[2px]"
        >
          {FURNISHING_OPTIONS.map((f) => (
            <option key={f} value={f}>
              {f === 'All' ? 'Any Furnishing' : f}
            </option>
          ))}
        </select>
      </div>

      {/* Availability */}
      <div>
        <label
          htmlFor="filter-availability"
          className="block text-xs font-semibold text-[#101B2D] mb-1.5"
        >
          Property Availability
        </label>
        <select
          id="filter-availability"
          value={availability}
          onChange={(e) => setAvailability(e.target.value as PropertyAvailability | 'All')}
          className="w-full px-3 py-2.5 text-sm bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] rounded-[2px]"
        >
          {AVAILABILITY_OPTIONS.map((a) => (
            <option key={a} value={a}>
              {a === 'All' ? 'Any Availability' : a}
            </option>
          ))}
        </select>
      </div>

      {activeFilters.length > 0 && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full py-2.5 border border-[#101B2D] text-[#101B2D] text-xs font-semibold hover:bg-[#101B2D] hover:text-white transition-colors rounded-[2px]"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
      {/* Mobile Compact Search + Filter Trigger */}
      <div className="lg:hidden flex items-center gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#858585] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Search Jaipur properties"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search locality, villa, ref ID..."
            className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-[#D9D4CA] text-[#17191D] rounded-[2px]"
          />
        </div>
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#101B2D] text-white text-xs font-semibold whitespace-nowrap rounded-[2px]"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#C5A46D]" />
          Filters{activeFilters.length > 0 ? ` (${activeFilters.length})` : ''}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-white border border-[#D9D4CA] p-6 sticky top-24">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E8E3DA]">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              Refine Search
            </h2>
            {activeFilters.length > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-medium text-[#9A7A43] hover:underline"
              >
                Reset
              </button>
            )}
          </div>
          {FilterFields}
        </aside>

        {/* Results Column */}
        <div className="lg:col-span-9 space-y-6">
          {/* Quick Corridor Filter Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {localityOptions.map((loc) => {
              const active = locality === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocality(loc)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors rounded-[2px] ${
                    active
                      ? 'bg-[#101B2D] text-white border-[#101B2D]'
                      : 'bg-white text-[#575757] border-[#D9D4CA] hover:border-[#101B2D] hover:text-[#101B2D]'
                  }`}
                >
                  {loc === 'All' ? 'All Jaipur' : loc}
                </button>
              );
            })}
          </div>

          {/* Toolbar */}
          <div className="bg-white border border-[#D9D4CA] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#17191D] tabular-nums">
              Showing <strong className="text-[#101B2D]">{displayed.length}</strong> of{' '}
              <strong className="text-[#101B2D]">{filtered.length}</strong>{' '}
              {filtered.length === 1 ? 'property' : 'properties'}
            </p>

            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <label htmlFor="sort-properties" className="text-xs text-[#575757]">
                  Sort by:
                </label>
                <select
                  id="sort-properties"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as 'newest' | 'price-asc' | 'price-desc' | 'popular'
                    )
                  }
                  className="px-3 py-1.5 text-xs bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] rounded-[2px]"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>

              <div className="hidden sm:inline-flex items-center border border-[#D9D4CA] p-0.5 bg-[#F7F5F0]">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`p-1.5 transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#101B2D] text-white'
                      : 'text-[#575757] hover:text-[#101B2D]'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`p-1.5 transition-colors ${
                    viewMode === 'list'
                      ? 'bg-[#101B2D] text-white'
                      : 'text-[#575757] hover:text-[#101B2D]'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters Bar */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#575757] mr-1">Active filters:</span>
              {activeFilters.map((f) => (
                <button
                  key={f.label}
                  type="button"
                  onClick={f.clear}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#D9D4CA] text-[#101B2D] hover:border-[#101B2D] transition-colors rounded-[2px]"
                >
                  <span>{f.label}</span>
                  <X className="w-3 h-3 text-[#858585]" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[#9A7A43] font-semibold hover:underline ml-2"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Results Grid / List / Empty State */}
          {displayed.length === 0 ? (
            <div className="bg-white border border-[#D9D4CA] p-12 text-center space-y-4">
              <h3 className="font-editorial text-3xl font-semibold text-[#101B2D]">
                No Properties Match Your Current Filters
              </h3>
              <p className="text-sm text-[#575757] max-w-md mx-auto">
                Try broadening your budget, area, or locality selection—or contact RK Reddy
                directly for off-market Jaipur residences and commercial spaces.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-[#101B2D] text-white text-xs font-semibold rounded-[2px]"
                >
                  Reset All Filters
                </button>
              </div>
            </div>
          ) : viewMode === 'list' ? (
            <div className="space-y-6">
              {displayed.map((property) => (
                <PropertyCard key={property.id} property={property} viewMode="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayed.map((property) => (
                <PropertyCard key={property.id} property={property} viewMode="grid" />
              ))}
            </div>
          )}

          {/* Load More */}
          {visibleCount < filtered.length && (
            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-8 py-3 border border-[#101B2D] text-[#101B2D] text-xs font-semibold tracking-wide hover:bg-[#101B2D] hover:text-white transition-colors rounded-[2px]"
              >
                Load More Properties ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Filter properties"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden flex"
          >
            <div
              className="fixed inset-0 bg-[#101B2D]/70 backdrop-blur-[2px]"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="relative ml-auto w-full max-w-sm bg-white h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E8E3DA]">
                  <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
                    Filter Properties
                  </h2>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    aria-label="Close filters"
                    className="p-2 text-[#17191D]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {FilterFields}
              </div>
              <div className="pt-6 mt-6 border-t border-[#E8E3DA]">
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="w-full py-3 bg-[#101B2D] text-white text-sm font-semibold rounded-[2px]"
                >
                  View {filtered.length} Results
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
