import { NextRequest, NextResponse } from 'next/server';
import {
  claimInitialAdminPassword,
  getAdminAuthMode,
  issueAdminToken,
  verifyAdminPassword,
} from '@/lib/server-store';

export async function GET() {
  const mode = await getAdminAuthMode();
  return NextResponse.json({ mode });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      action?: 'login' | 'claim';
      password?: string;
    };
    const password = typeof body.password === 'string' ? body.password : '';
    const action = body.action ?? 'login';

    if (action === 'claim') {
      const claimResult = await claimInitialAdminPassword(password);
      if (!claimResult.ok) {
        return NextResponse.json({ error: claimResult.error }, { status: 400 });
      }
      const token = issueAdminToken();
      return NextResponse.json({ token, mode: 'claimed' }, { status: 201 });
    }

    const valid = await verifyAdminPassword(password);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid admin password.' }, { status: 401 });
    }

    const token = issueAdminToken();
    const mode = await getAdminAuthMode();
    return NextResponse.json({ token, mode });
  } catch {
    return NextResponse.json({ error: 'Authentication failed.' }, { status: 400 });
  }
}
