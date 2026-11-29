import { NextRequest, NextResponse } from 'next/server';
import { readStore, verifyAdminBearerHeader, writeStore } from '@/lib/server-store';
import { sanitizeSafeUrl } from '@/lib/property-utils';
import type { BrandConfig } from '@/lib/types';

export async function GET() {
  try {
    const store = await readStore();
    return NextResponse.json({ config: store.brandConfig });
  } catch {
    return NextResponse.json({ error: 'Unable to load brand configuration.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!verifyAdminBearerHeader(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<BrandConfig>;
    const store = await readStore();
    const cur = store.brandConfig;

    store.brandConfig = {
      ...cur,
      representativeName:
        typeof body.representativeName === 'string' && body.representativeName.trim()
          ? body.representativeName.trim()
          : cur.representativeName,
      location:
        typeof body.location === 'string' && body.location.trim()
          ? body.location.trim()
          : cur.location,
      officeAddressNote:
        typeof body.officeAddressNote === 'string'
          ? body.officeAddressNote.trim()
          : cur.officeAddressNote,
      phoneDisplay:
        typeof body.phoneDisplay === 'string' && body.phoneDisplay.trim()
          ? body.phoneDisplay.trim()
          : cur.phoneDisplay,
      whatsappDigits:
        typeof body.whatsappDigits === 'string' && body.whatsappDigits.replace(/[^\d]/g, '').length >= 10
          ? body.whatsappDigits.replace(/[^\d]/g, '')
          : cur.whatsappDigits,
      email: typeof body.email === 'string' ? body.email.trim() : cur.email,
      instagramUrl:
        typeof body.instagramUrl === 'string'
          ? sanitizeSafeUrl(body.instagramUrl, cur.instagramUrl)
          : cur.instagramUrl,
      facebookUrl:
        typeof body.facebookUrl === 'string'
          ? sanitizeSafeUrl(body.facebookUrl, cur.facebookUrl)
          : cur.facebookUrl,
      youtubeUrl:
        typeof body.youtubeUrl === 'string'
          ? sanitizeSafeUrl(body.youtubeUrl, cur.youtubeUrl)
          : cur.youtubeUrl,
    };

    await writeStore(store);
    return NextResponse.json({ config: store.brandConfig });
  } catch {
    return NextResponse.json({ error: 'Unable to update configuration.' }, { status: 400 });
  }
}
