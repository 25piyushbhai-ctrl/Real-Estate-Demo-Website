import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { readStore, writeStore } from '@/lib/server-store';
import { validateNewsletterEmail } from '@/lib/property-utils';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: unknown };
    const result = validateNewsletterEmail(body.email);
    if (!result.valid) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    const email = String(body.email).trim().toLowerCase();
    const store = await readStore();
    const exists = store.subscribers.some((s) => s.email === email);
    if (!exists) {
      store.subscribers.unshift({
        id: `sub-${crypto.randomBytes(4).toString('hex')}`,
        email,
        createdAt: new Date().toISOString(),
      });
      await writeStore(store);
    }

    return NextResponse.json({
      ok: true,
      message: exists
        ? 'You are already subscribed to Jaipur Market Briefings.'
        : 'Subscribed. You will receive periodic Jaipur real estate market insights.',
    });
  } catch {
    return NextResponse.json({ error: 'Unable to process subscription.' }, { status: 400 });
  }
}
