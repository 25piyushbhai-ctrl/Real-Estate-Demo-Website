import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { readStore, verifyAdminBearerHeader, writeStore } from '@/lib/server-store';
import { sanitizeSafeUrl, slugify } from '@/lib/property-utils';
import type { Property } from '@/lib/types';

export async function GET() {
  try {
    const store = await readStore();
    return NextResponse.json({ properties: store.properties });
  } catch {
    return NextResponse.json({ error: 'Unable to load properties.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!verifyAdminBearerHeader(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<Property>;
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const locality = typeof body.locality === 'string' ? body.locality.trim() : '';
    if (title.length < 3 || locality.length < 2) {
      return NextResponse.json(
        { error: 'Property title and locality are required.' },
        { status: 400 }
      );
    }

    const store = await readStore();
    const id = `prop-${crypto.randomBytes(4).toString('hex')}`;
    const baseSlug = slugify(`${title}-${locality}`) || id;
    const uniqueSlug = store.properties.some((p) => p.slug === baseSlug)
      ? `${baseSlug}-${id.slice(-4)}`
      : baseSlug;

    const rawImages = Array.isArray(body.images)
      ? body.images
          .filter((img): img is string => typeof img === 'string' && img.trim().length > 0)
          .map((img) => sanitizeSafeUrl(img, '/images/hero-jaipur-villa.jpg'))
      : ['/images/hero-jaipur-villa.jpg'];

    const newProperty: Property = {
      id,
      slug: uniqueSlug,
      referenceId:
        typeof body.referenceId === 'string' && body.referenceId.trim()
          ? body.referenceId.trim().slice(0, 32)
          : `PJ-${Date.now().toString().slice(-5)}`,
      title,
      purpose: body.purpose === 'Rent' ? 'Rent' : 'Buy',
      category: body.category ?? 'Luxury Apartments',
      locality,
      city: typeof body.city === 'string' && body.city.trim() ? body.city.trim() : 'Jaipur',
      price: Number.isFinite(Number(body.price)) ? Math.max(0, Number(body.price)) : 0,
      priceDisplayNote:
        typeof body.priceDisplayNote === 'string' ? body.priceDisplayNote.trim() : undefined,
      bedrooms: Number.isFinite(Number(body.bedrooms)) ? Math.max(0, Number(body.bedrooms)) : 0,
      bathrooms: Number.isFinite(Number(body.bathrooms)) ? Math.max(0, Number(body.bathrooms)) : 0,
      carpetAreaSqFt: Number.isFinite(Number(body.carpetAreaSqFt))
        ? Math.max(0, Number(body.carpetAreaSqFt))
        : 0,
      builtUpAreaSqFt: Number.isFinite(Number(body.builtUpAreaSqFt))
        ? Math.max(0, Number(body.builtUpAreaSqFt))
        : 0,
      furnishing: body.furnishing ?? 'Semi-Furnished',
      availability: body.availability ?? 'Ready to Move',
      status: body.status ?? 'Available',
      facing: typeof body.facing === 'string' && body.facing.trim() ? body.facing.trim() : 'East',
      parking:
        typeof body.parking === 'string' && body.parking.trim()
          ? body.parking.trim()
          : 'Covered Parking',
      featured: Boolean(body.featured),
      isSample: body.isSample === true,
      popularityScore: 80,
      createdAt: new Date().toISOString(),
      images: rawImages.length > 0 ? rawImages : ['/images/hero-jaipur-villa.jpg'],
      summary:
        typeof body.summary === 'string' && body.summary.trim()
          ? body.summary.trim()
          : `${title} located in ${locality}, Jaipur.`,
      description:
        typeof body.description === 'string' && body.description.trim()
          ? body.description.trim()
          : `${title} in ${locality}, Jaipur. Contact Property Junction for full specifications and site visit scheduling.`,
      highlights: Array.isArray(body.highlights)
        ? body.highlights.filter((h): h is string => typeof h === 'string' && h.trim().length > 0)
        : ['Curated advisory by Property Junction', 'Private site visit by appointment'],
      amenities: Array.isArray(body.amenities)
        ? body.amenities.filter((a): a is string => typeof a === 'string' && a.trim().length > 0)
        : ['24x7 Security', 'Covered Parking'],
      nearbyContext: Array.isArray(body.nearbyContext) ? body.nearbyContext : [],
      coordinates:
        body.coordinates &&
        Number.isFinite(body.coordinates.lat) &&
        Number.isFinite(body.coordinates.lng)
          ? body.coordinates
          : { lat: 26.9124, lng: 75.7873 },
    };

    store.properties.unshift(newProperty);
    await writeStore(store);

    return NextResponse.json({ property: newProperty }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Unable to create property.' }, { status: 400 });
  }
}
