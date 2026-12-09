import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getAdminSession } from '@/lib/session';
import { submitToIndexNow } from '@/lib/indexnow';

// Admin only: send every sitemap URL to IndexNow (Bing, Yandex, …).
export async function POST() {
  if (!getAdminSession(cookies())) {
    return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
  }
  try {
    const result = await submitToIndexNow();
    return NextResponse.json(result, { status: result.ok ? 200 : 502 });
  } catch (err) {
    console.error('[indexnow]', err?.message || err);
    return NextResponse.json({ ok: false, message: 'Could not reach IndexNow. Try again in a few minutes.' }, { status: 502 });
  }
}
