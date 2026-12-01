import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getAdminSession } from '@/lib/session';
import { createCustomPaymentLink, hasRazorpay, listAdminPaymentLinks } from '@/lib/pay-links';

export const dynamic = 'force-dynamic';

const notConfigured = () =>
  NextResponse.json({ error: 'Razorpay keys are not set (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET).' }, { status: 503 });

// Admin: recent payment links created from the admin panel.
export async function GET() {
  if (!getAdminSession(cookies())) return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
  if (!hasRazorpay()) return notConfigured();
  try {
    return NextResponse.json({ links: await listAdminPaymentLinks() });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 502 });
  }
}

// Admin: create a payment link for any amount.
export async function POST(req) {
  const session = getAdminSession(cookies());
  if (!session) return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
  if (!hasRazorpay()) return notConfigured();

  const body = await req.json().catch(() => ({}));
  try {
    const link = await createCustomPaymentLink({ ...body, createdBy: session.name });
    return NextResponse.json({ ok: true, link });
  } catch (err) {
    const status = /Enter|No booking/.test(err.message) ? 400 : 502;
    return NextResponse.json({ error: err.message }, { status });
  }
}
