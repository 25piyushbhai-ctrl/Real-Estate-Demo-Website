export type PropertyPurpose = 'Buy' | 'Rent';

export type PropertyCategory =
  | 'Luxury Apartments'
  | 'Residential Villas'
  | 'Independent Houses'
  | 'Residential Plots'
  | 'Commercial Spaces'
  | 'Office Spaces';

export type FurnishingStatus =
  | 'Fully Furnished'
  | 'Semi-Furnished'
  | 'Unfurnished'
  | 'Warm Shell';

export type PropertyAvailability =
  | 'Ready to Move'
  | 'Under Construction'
  | 'Available for Lease'
  | 'Upcoming';

export type PropertyStatus = 'Available' | 'Reserved' | 'Sold / Leased';

export interface FloorPlanRoom {
  label: string;
  dimensions: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Property {
  id: string;
  slug: string;
  referenceId: string;
  title: string;
  purpose: PropertyPurpose;
  category: PropertyCategory;
  locality: string;
  city: string;
  price: number; // INR total for Buy, INR per month for Rent
  priceDisplayNote?: string;
  bedrooms: number;
  bathrooms: number;
  carpetAreaSqFt: number;
  builtUpAreaSqFt: number;
  furnishing: FurnishingStatus;
  availability: PropertyAvailability;
  status: PropertyStatus;
  facing: string;
  parking: string;
  featured: boolean;
  isSample: boolean;
  popularityScore: number;
  createdAt: string;
  images: string[];
  summary: string;
  description: string;
  highlights: string[];
  amenities: string[];
  nearbyContext: { label: string; category: string }[];
  coordinates: { lat: number; lng: number };
  floorPlan?: {
    title: string;
    totalAreaLabel: string;
    rooms: FloorPlanRoom[];
  };
}

export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  developerNote: string;
  locality: string;
  category: 'Residential' | 'Commercial' | 'Plotted Development';
  configuration: string;
  approvalNote: string;
  isSample: boolean;
  image: string;
  summary: string;
  highlights: string[];
  coordinates: { lat: number; lng: number };
}

export interface LocalityGuide {
  slug: string;
  name: string;
  corridor: string;
  image: string;
  summary: string;
  character: string;
  coordinates: { lat: number; lng: number };
  mapPosition: { x: number; y: number }; // percentage on custom Jaipur locality map
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTimeMinutes: number;
  author: string;
  coverImage: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export type EnquiryType =
  | 'Property Enquiry'
  | 'Buy Property'
  | 'Rent Property'
  | 'Sell Property'
  | 'Commercial Property'
  | 'Project Enquiry'
  | 'General Consultation'
  | 'Client Story';

export type EnquiryStatus = 'New' | 'Contacted' | 'Closed';

export interface Enquiry {
  id: string;
  type: EnquiryType;
  name: string;
  phone: string;
  email?: string;
  localityPreference?: string;
  propertyCategory?: string;
  budgetRange?: string;
  propertyRefId?: string;
  propertyTitle?: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface BrandConfig {
  brandName: string;
  businessSubtitle: string;
  representativeName: string;
  representativeRole: string;
  location: string;
  officeAddressNote: string;
  phoneDisplay: string;
  whatsappDigits: string;
  email: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  approvalPositioning: string;
}

export interface PropertyFilterParams {
  purpose?: PropertyPurpose | 'All';
  query?: string;
  locality?: string;
  category?: PropertyCategory | 'All';
  minBudget?: number | null;
  maxBudget?: number | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  minArea?: number | null;
  maxArea?: number | null;
  furnishing?: FurnishingStatus | 'All';
  availability?: PropertyAvailability | 'All';
  sortBy?: 'newest' | 'price-asc' | 'price-desc' | 'popular';
}

export interface FaqItem {
  id: string;
  category: 'Buying' | 'Renting' | 'Legal & Approvals' | 'Consultation';
  question: string;
  answer: string;
}
