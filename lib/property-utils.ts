import type {
  EnquiryType,
  Property,
  PropertyFilterParams,
  PropertyPurpose,
} from './types';

export function formatIndianCurrency(amount: number, purpose: PropertyPurpose): string {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Price on Request';
  }

  if (purpose === 'Rent') {
    const formatted = new Intl.NumberFormat('en-IN').format(Math.round(amount));
    return `₹${formatted} / mo`;
  }

  if (amount >= 10_000_000) {
    const crores = amount / 10_000_000;
    const rounded = crores >= 10 ? crores.toFixed(1) : crores.toFixed(2);
    return `₹${rounded.replace(/\.00$/, '').replace(/(\.\d)0$/, '$1')} Cr`;
  }

  if (amount >= 100_000) {
    const lakhs = amount / 100_000;
    const rounded = lakhs >= 100 ? lakhs.toFixed(0) : lakhs.toFixed(1);
    return `₹${rounded.replace(/\.0$/, '')} Lakh`;
  }

  return `₹${new Intl.NumberFormat('en-IN').format(Math.round(amount))}`;
}

export function formatArea(sqFt: number): string {
  if (!Number.isFinite(sqFt) || sqFt <= 0) return 'On Request';
  return `${new Intl.NumberFormat('en-IN').format(Math.round(sqFt))} sq. ft.`;
}

export function filterAndSortProperties(
  properties: Property[],
  filters: PropertyFilterParams
): Property[] {
  const query = (filters.query ?? '').trim().toLowerCase();
  const locality = (filters.locality ?? '').trim().toLowerCase();

  const filtered = properties.filter((item) => {
    if (filters.purpose && filters.purpose !== 'All' && item.purpose !== filters.purpose) {
      return false;
    }

    if (filters.category && filters.category !== 'All' && item.category !== filters.category) {
      return false;
    }

    if (locality && locality !== 'all' && item.locality.toLowerCase() !== locality) {
      return false;
    }

    if (query) {
      const searchable = [
        item.title,
        item.locality,
        item.category,
        item.referenceId,
        item.summary,
        item.city,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }

    if (typeof filters.minBudget === 'number' && Number.isFinite(filters.minBudget)) {
      if (item.price < filters.minBudget) return false;
    }

    if (typeof filters.maxBudget === 'number' && Number.isFinite(filters.maxBudget)) {
      if (item.price > filters.maxBudget) return false;
    }

    if (typeof filters.bedrooms === 'number' && filters.bedrooms > 0) {
      if (item.bedrooms < filters.bedrooms) return false;
    }

    if (typeof filters.bathrooms === 'number' && filters.bathrooms > 0) {
      if (item.bathrooms < filters.bathrooms) return false;
    }

    if (typeof filters.minArea === 'number' && Number.isFinite(filters.minArea)) {
      if (item.builtUpAreaSqFt < filters.minArea) return false;
    }

    if (typeof filters.maxArea === 'number' && Number.isFinite(filters.maxArea)) {
      if (item.builtUpAreaSqFt > filters.maxArea) return false;
    }

    if (
      filters.furnishing &&
      filters.furnishing !== 'All' &&
      item.furnishing !== filters.furnishing
    ) {
      return false;
    }

    if (
      filters.availability &&
      filters.availability !== 'All' &&
      item.availability !== filters.availability
    ) {
      return false;
    }

    return true;
  });

  const sortBy = filters.sortBy ?? 'newest';
  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'popular':
        return b.popularityScore - a.popularityScore;
      case 'newest':
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });
}

export interface SearchSuggestion {
  label: string;
  type: 'Locality' | 'Category' | 'Property';
  value: string;
}

export function getSearchSuggestions(
  properties: Property[],
  rawQuery: string,
  extraLocalities: string[] = []
): SearchSuggestion[] {
  const q = rawQuery.trim().toLowerCase();
  const suggestions: SearchSuggestion[] = [];
  const seen = new Set<string>();

  const localities = Array.from(
    new Set([...properties.map((p) => p.locality), ...extraLocalities])
  );
  const categories = Array.from(new Set(properties.map((p) => p.category)));

  for (const loc of localities) {
    if (!q || loc.toLowerCase().includes(q)) {
      const key = `loc:${loc.toLowerCase()}`;
      if (!seen.has(key)) {
        seen.add(key);
        suggestions.push({ label: loc, type: 'Locality', value: loc });
      }
    }
  }

  for (const cat of categories) {
    if (!q || cat.toLowerCase().includes(q)) {
      const key = `cat:${cat.toLowerCase()}`;
      if (!seen.has(key)) {
        seen.add(key);
        suggestions.push({ label: cat, type: 'Category', value: cat });
      }
    }
  }

  if (q.length >= 2) {
    for (const prop of properties) {
      if (
        prop.title.toLowerCase().includes(q) ||
        prop.referenceId.toLowerCase().includes(q)
      ) {
        const key = `prop:${prop.slug}`;
        if (!seen.has(key)) {
          seen.add(key);
          suggestions.push({
            label: `${prop.title} (${prop.locality})`,
            type: 'Property',
            value: prop.title,
          });
        }
      }
    }
  }

  return suggestions.slice(0, 7);
}

export function buildWhatsAppUrl(whatsappDigits: string, message: string): string {
  const cleaned = whatsappDigits.replace(/[^\d]/g, '') || '919352521379';
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

export function buildPropertyWhatsAppMessage(property: {
  title: string;
  referenceId: string;
  locality: string;
  purpose: PropertyPurpose;
}): string {
  return `Hello Property Junction (RK Reddy), I would like to enquire about "${property.title}" (Ref: ${property.referenceId}) in ${property.locality}, Jaipur [${property.purpose}]. Please share current availability and consultation timings.`;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const VALID_ENQUIRY_TYPES: EnquiryType[] = [
  'Property Enquiry',
  'Buy Property',
  'Rent Property',
  'Sell Property',
  'Commercial Property',
  'Project Enquiry',
  'General Consultation',
  'Client Story',
];

export function validateEnquiryInput(input: {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  message?: unknown;
  type?: unknown;
}): ValidationResult {
  const errors: Record<string, string> = {};

  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const phone = typeof input.phone === 'string' ? input.phone.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  const message = typeof input.message === 'string' ? input.message.trim() : '';
  const type = typeof input.type === 'string' ? input.type.trim() : '';

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter your full name (2–100 characters).';
  }

  const digits = phone.replace(/[^\d]/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.length < 5 || message.length > 2000) {
    errors.message = 'Please share brief details of your requirement (at least 5 characters).';
  }

  if (type && !VALID_ENQUIRY_TYPES.includes(type as EnquiryType)) {
    errors.type = 'Invalid enquiry category.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateNewsletterEmail(email: unknown): {
  valid: boolean;
  error?: string;
} {
  const value = typeof email === 'string' ? email.trim() : '';
  if (!value) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) || value.length > 160) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function sanitizeSafeUrl(url: string, fallback = '#'): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function buildFilterQueryString(
  filters: Partial<PropertyFilterParams>,
  lockedPurpose?: PropertyPurpose
): string {
  const params = new URLSearchParams();
  if (!lockedPurpose && filters.purpose && filters.purpose !== 'All') {
    params.set('purpose', filters.purpose);
  }
  if (filters.query && filters.query.trim()) {
    params.set('q', filters.query.trim());
  }
  if (filters.locality && filters.locality !== 'All') {
    params.set('locality', filters.locality);
  }
  if (filters.category && filters.category !== 'All') {
    params.set('category', filters.category);
  }
  if (typeof filters.minBudget === 'number' && Number.isFinite(filters.minBudget) && filters.minBudget > 0) {
    params.set('minBudget', String(filters.minBudget));
  }
  if (typeof filters.maxBudget === 'number' && Number.isFinite(filters.maxBudget) && filters.maxBudget > 0) {
    params.set('maxBudget', String(filters.maxBudget));
  }
  if (typeof filters.bedrooms === 'number' && filters.bedrooms > 0) {
    params.set('bedrooms', String(filters.bedrooms));
  }
  if (typeof filters.bathrooms === 'number' && filters.bathrooms > 0) {
    params.set('bathrooms', String(filters.bathrooms));
  }
  if (typeof filters.minArea === 'number' && Number.isFinite(filters.minArea) && filters.minArea > 0) {
    params.set('minArea', String(filters.minArea));
  }
  if (typeof filters.maxArea === 'number' && Number.isFinite(filters.maxArea) && filters.maxArea > 0) {
    params.set('maxArea', String(filters.maxArea));
  }
  if (filters.furnishing && filters.furnishing !== 'All') {
    params.set('furnishing', filters.furnishing);
  }
  if (filters.availability && filters.availability !== 'All') {
    params.set('availability', filters.availability);
  }
  if (filters.sortBy && filters.sortBy !== 'newest') {
    params.set('sort', filters.sortBy);
  }
  return params.toString();
}

export function buildShortlistWhatsAppMessage(
  properties: Array<{ title: string; referenceId: string; locality: string }>
): string {
  if (properties.length === 0) {
    return 'Hello Property Junction (RK Reddy), I would like to discuss property options in Jaipur.';
  }
  const list = properties
    .map((p, idx) => `${idx + 1}. ${p.title} (${p.locality} · Ref ${p.referenceId})`)
    .join('\n');
  return `Hello Property Junction (RK Reddy), I have shortlisted the following illustrative properties on your website and would like to discuss current verified availability:\n${list}`;
}

