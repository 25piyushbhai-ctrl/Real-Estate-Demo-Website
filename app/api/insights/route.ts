import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { readStore, verifyAdminBearerHeader, writeStore } from '@/lib/server-store';
import { sanitizeSafeUrl, slugify } from '@/lib/property-utils';
import type { InsightArticle } from '@/lib/types';

export async function GET() {
  try {
    const store = await readStore();
    return NextResponse.json({ insights: store.insights });
  } catch {
    return NextResponse.json({ error: 'Unable to load insights.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!verifyAdminBearerHeader(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      title?: string;
      category?: string;
      excerpt?: string;
      bodyText?: string;
      coverImage?: string;
      author?: string;
    };
    const title = (body.title ?? '').trim();
    const excerpt = (body.excerpt ?? '').trim();
    const bodyText = (body.bodyText ?? '').trim();

    if (title.length < 5 || excerpt.length < 10 || bodyText.length < 20) {
      return NextResponse.json(
        { error: 'Title, excerpt, and article content are required.' },
        { status: 400 }
      );
    }

    const store = await readStore();
    const id = `art-${crypto.randomBytes(4).toString('hex')}`;
    const baseSlug = slugify(title) || id;
    const uniqueSlug = store.insights.some((a) => a.slug === baseSlug)
      ? `${baseSlug}-${id.slice(-4)}`
      : baseSlug;

    const paragraphs = bodyText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    const article: InsightArticle = {
      id,
      slug: uniqueSlug,
      title,
      category: (body.category ?? 'Market Insights').trim() || 'Market Insights',
      publishedAt: new Date().toISOString().slice(0, 10),
      readTimeMinutes: Math.max(2, Math.ceil(bodyText.split(/\s+/).length / 180)),
      author: (body.author ?? 'RK Reddy · Property Junction').trim(),
      coverImage: sanitizeSafeUrl(
        body.coverImage ?? '/images/jaipur-residential-enclave.jpg',
        '/images/jaipur-residential-enclave.jpg'
      ),
      excerpt,
      sections: [
        {
          heading: 'Editorial Overview',
          paragraphs,
        },
      ],
    };

    store.insights.unshift(article);
    await writeStore(store);

    return NextResponse.json({ article }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Unable to publish insight article.' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!verifyAdminBearerHeader(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Article ID is required.' }, { status: 400 });
    }
    const store = await readStore();
    store.insights = store.insights.filter((a) => a.id !== id);
    await writeStore(store);
    return NextResponse.json({ deleted: true });
  } catch {
    return NextResponse.json({ error: 'Unable to delete article.' }, { status: 500 });
  }
}
