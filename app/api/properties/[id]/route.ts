import { NextRequest, NextResponse } from 'next/server';
import { readStore, verifyAdminBearerHeader, writeStore } from '@/lib/server-store';
import { sanitizeSafeUrl } from '@/lib/property-utils';
import type { Property } from '@/lib/types';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const store = await readStore();
    const property = store.properties.find((p) => p.id === id || p.slug === id);
    if (!property) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }
    return NextResponse.json({ property });
  } catch {
    return NextResponse.json({ error: 'Unable to load property.' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifyAdminBearerHeader(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await req.json()) as Partial<Property>;
    const store = await readStore();
    const idx = store.properties.findIndex((p) => p.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }

    const existing = store.properties[idx];
    const updated: Property = {
      ...existing,
      title: typeof body.title === 'string' && body.title.trim() ? body.title.trim() : existing.title,
      locality:
        typeof body.locality === 'string' && body.locality.trim()
          ? body.locality.trim()
          : existing.locality,
      purpose: body.purpose === 'Buy' || body.purpose === 'Rent' ? body.purpose : existing.purpose,
      category: body.category ?? existing.category,
      price:
        typeof body.price === 'number' && Number.isFinite(body.price)
          ? Math.max(0, body.price)
          : existing.price,
      bedrooms:
        typeof body.bedrooms === 'number' && Number.isFinite(body.bedrooms)
          ? Math.max(0, body.bedrooms)
          : existing.bedrooms,
      bathrooms:
        typeof body.bathrooms === 'number' && Number.isFinite(body.bathrooms)
          ? Math.max(0, body.bathrooms)
          : existing.bathrooms,
      builtUpAreaSqFt:
        typeof body.builtUpAreaSqFt === 'number' && Number.isFinite(body.builtUpAreaSqFt)
          ? Math.max(0, body.builtUpAreaSqFt)
          : existing.builtUpAreaSqFt,
      carpetAreaSqFt:
        typeof body.carpetAreaSqFt === 'number' && Number.isFinite(body.carpetAreaSqFt)
          ? Math.max(0, body.carpetAreaSqFt)
          : existing.carpetAreaSqFt,
      furnishing: body.furnishing ?? existing.furnishing,
      availability: body.availability ?? existing.availability,
      status: body.status ?? existing.status,
      featured: typeof body.featured === 'boolean' ? body.featured : existing.featured,
      isSample: typeof body.isSample === 'boolean' ? body.isSample : existing.isSample,
      summary: typeof body.summary === 'string' ? body.summary.trim() : existing.summary,
      description:
        typeof body.description === 'string' ? body.description.trim() : existing.description,
      images: Array.isArray(body.images) && body.images.length > 0
        ? body.images.map((img) => sanitizeSafeUrl(img, '/images/hero-jaipur-villa.jpg'))
        : existing.images,
    };

    store.properties[idx] = updated;
    await writeStore(store);

    return NextResponse.json({ property: updated });
  } catch {
    return NextResponse.json({ error: 'Unable to update property.' }, { status: 400 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifyAdminBearerHeader(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const store = await readStore();
    const before = store.properties.length;
    store.properties = store.properties.filter((p) => p.id !== id);
    if (store.properties.length === before) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }
    await writeStore(store);
    return NextResponse.json({ deleted: true });
  } catch {
    return NextResponse.json({ error: 'Unable to delete property.' }, { status: 500 });
  }
}
