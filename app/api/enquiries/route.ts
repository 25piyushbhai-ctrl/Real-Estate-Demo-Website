import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { readStore, verifyAdminBearerHeader, writeStore } from '@/lib/server-store';
import { validateEnquiryInput } from '@/lib/property-utils';
import type { Enquiry, EnquiryStatus, EnquiryType } from '@/lib/types';

export async function GET(req: NextRequest) {
  if (!verifyAdminBearerHeader(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const store = await readStore();
    return NextResponse.json({
      enquiries: store.enquiries,
      subscribersCount: store.subscribers.length,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to load enquiries.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const validation = validateEnquiryInput(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Please check the form fields.', errors: validation.errors },
        { status: 400 }
      );
    }

    const store = await readStore();
    const enquiry: Enquiry = {
      id: `enq-${crypto.randomBytes(4).toString('hex')}`,
      type: (typeof body.type === 'string' ? body.type.trim() : 'General Consultation') as EnquiryType,
      name: String(body.name).trim(),
      phone: String(body.phone).trim(),
      email: typeof body.email === 'string' && body.email.trim() ? body.email.trim() : undefined,
      localityPreference:
        typeof body.localityPreference === 'string' && body.localityPreference.trim()
          ? body.localityPreference.trim().slice(0, 120)
          : undefined,
      propertyCategory:
        typeof body.propertyCategory === 'string' && body.propertyCategory.trim()
          ? body.propertyCategory.trim().slice(0, 80)
          : undefined,
      budgetRange:
        typeof body.budgetRange === 'string' && body.budgetRange.trim()
          ? body.budgetRange.trim().slice(0, 80)
          : undefined,
      propertyRefId:
        typeof body.propertyRefId === 'string' && body.propertyRefId.trim()
          ? body.propertyRefId.trim().slice(0, 40)
          : undefined,
      propertyTitle:
        typeof body.propertyTitle === 'string' && body.propertyTitle.trim()
          ? body.propertyTitle.trim().slice(0, 160)
          : undefined,
      message: String(body.message).trim(),
      status: 'New',
      createdAt: new Date().toISOString(),
    };

    store.enquiries.unshift(enquiry);
    await writeStore(store);

    return NextResponse.json({ ok: true, id: enquiry.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Unable to submit enquiry.' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!verifyAdminBearerHeader(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { id?: string; status?: EnquiryStatus };
    if (!body.id || !body.status || !['New', 'Contacted', 'Closed'].includes(body.status)) {
      return NextResponse.json({ error: 'Invalid enquiry update payload.' }, { status: 400 });
    }
    const store = await readStore();
    const target = store.enquiries.find((e) => e.id === body.id);
    if (!target) {
      return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 });
    }
    target.status = body.status;
    await writeStore(store);
    return NextResponse.json({ enquiry: target });
  } catch {
    return NextResponse.json({ error: 'Unable to update enquiry.' }, { status: 400 });
  }
}
