import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getAdminSession } from '@/lib/session';
import { cancelPaymentLink } from '@/lib/pay-links';

// Admin: cancel an unpaid link (DELETE /api/admin/payment-links/<id>).
export async function DELETE(req, { params }) {
  if (!getAdminSession(cookies())) return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
  try {
    return NextResponse.json({ ok: true, link: await cancelPaymentLink(params.id) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 502 });
  }
}
