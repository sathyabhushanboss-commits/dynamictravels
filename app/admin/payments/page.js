import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/session';
import AdminNav from '@/components/AdminNav';
import PaymentLinksManager from '@/components/PaymentLinksManager';

export const dynamic = 'force-dynamic';

export default function AdminPayments() {
  if (!getAdminSession(cookies())) redirect('/admin');

  return (
    <main className="min-h-screen bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-2">
          <div className="text-xs font-semibold uppercase tracking-wide text-route-teal">Admin</div>
          <h1 className="font-display text-3xl font-bold text-asphalt">Payment Links</h1>
        </div>
        <AdminNav />
        <PaymentLinksManager />
      </div>
    </main>
  );
}
