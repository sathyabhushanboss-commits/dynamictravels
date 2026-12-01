'use client';

import { useEffect, useState } from 'react';
import { ONLINE_FEE_RATE } from '@/lib/payments';
import { formatINR } from '@/lib/pricing';
import { SITE } from '@/lib/site';

const EMPTY = { amount: '', name: '', phone: '', email: '', purpose: '', bookingId: '', addFee: true, notify: false, expiresInDays: 7 };

const STATUS_STYLES = {
  created: 'bg-amber/10 text-amber-dark',
  partially_paid: 'bg-route-teal/10 text-route-teal',
  paid: 'bg-route-green/10 text-route-green',
  expired: 'bg-asphalt/10 text-asphalt/50',
  cancelled: 'bg-asphalt/10 text-asphalt/50',
};
const STATUS_LABEL = { created: 'Unpaid', partially_paid: 'Part paid', paid: 'Paid', expired: 'Expired', cancelled: 'Cancelled' };

// Message the admin sends the customer from their own WhatsApp.
function shareUrl(link) {
  const first = String(link.customer || '').split(' ')[0];
  const text = [
    `Hi${first ? ` ${first}` : ''} 👋`,
    `Here is your secure payment link from ${SITE.name}:`,
    link.purpose ? `For: ${link.purpose}` : null,
    `Amount: ${formatINR(link.amount)}`,
    '',
    link.url,
    '',
    'You can pay by UPI, card, netbanking or wallet. Thank you!',
  ]
    .filter((l) => l !== null)
    .join('\n');
  const to = link.phone ? `91${String(link.phone).replace(/\D/g, '').slice(-10)}` : '';
  return `https://wa.me/${to}?text=${encodeURIComponent(text)}`;
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="rounded-full border border-asphalt/20 px-3 py-1.5 text-xs font-semibold text-asphalt hover:border-asphalt"
    >
      {copied ? 'Copied ✓' : 'Copy link'}
    </button>
  );
}

export default function PaymentLinksManager() {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState(null);
  const [links, setLinks] = useState(null);
  const [listError, setListError] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const amount = Math.round(Number(form.amount) || 0);
  const fee = form.addFee ? Math.round(amount * ONLINE_FEE_RATE) : 0;

  async function loadLinks() {
    setListError('');
    try {
      const res = await fetch('/api/admin/payment-links');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setLinks(data.links);
    } catch (err) {
      setListError(err.message || 'Could not load links.');
      setLinks([]);
    }
  }

  useEffect(() => {
    loadLinks();
  }, []);

  async function create(e) {
    e.preventDefault();
    setError('');
    setCreated(null);
    if (amount < 1) return setError('Enter the amount to collect.');
    setBusy(true);
    try {
      const res = await fetch('/api/admin/payment-links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, amount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setCreated(data.link);
      setForm(EMPTY);
      setLinks((l) => [data.link, ...(l || [])]);
    } catch (err) {
      setError(err.message || 'Could not create the link.');
    } finally {
      setBusy(false);
    }
  }

  async function cancel(link) {
    if (!window.confirm(`Cancel the ${formatINR(link.amount)} link for ${link.customer || 'this customer'}? It will stop working.`)) return;
    const res = await fetch(`/api/admin/payment-links/${link.id}`, { method: 'DELETE' });
    const data = await res.json();
    if (res.ok) setLinks((l) => l.map((x) => (x.id === link.id ? data.link : x)));
    else window.alert(data.error || 'Could not cancel.');
  }

  const input = 'w-full rounded-xl border-2 border-asphalt/10 px-3 py-2.5 text-sm focus:border-route-teal focus:outline-none';
  const label = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-asphalt/50';

  return (
    <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
      {/* Create */}
      <div>
        <form onSubmit={create} className="rounded-2xl border border-asphalt/10 bg-white p-6 shadow-ticket">
          <h2 className="font-display text-lg font-bold text-asphalt">Create a payment link</h2>
          <p className="mt-1 text-sm text-asphalt/60">Customer can pay by UPI, card, netbanking or wallet.</p>

          <label className="mt-5 block">
            <span className={label}>Amount (₹) *</span>
            <input className={`${input} font-display text-2xl font-bold`} type="number" min="1" step="1" inputMode="numeric" placeholder="3000" value={form.amount} onChange={set('amount')} required />
          </label>

          <label className="mt-3 flex items-center gap-2 text-sm text-asphalt/80">
            <input type="checkbox" checked={form.addFee} onChange={set('addFee')} />
            Add {+(ONLINE_FEE_RATE * 100).toFixed(2)}% online payment fee
          </label>

          {amount > 0 && (
            <div className="mt-3 rounded-xl bg-mist p-3 text-sm">
              <div className="flex justify-between text-asphalt/70"><span>Amount</span><span>{formatINR(amount)}</span></div>
              {fee > 0 && <div className="flex justify-between text-asphalt/70"><span>Online payment fee</span><span>{formatINR(fee)}</span></div>}
              <div className="mt-1 flex justify-between border-t border-asphalt/10 pt-1 font-bold text-asphalt"><span>Customer pays</span><span>{formatINR(amount + fee)}</span></div>
            </div>
          )}

          <div className="mt-4 grid gap-3">
            <label className="block">
              <span className={label}>Customer name</span>
              <input className={input} value={form.name} onChange={set('name')} placeholder="Ravi Kumar" />
            </label>
            <label className="block">
              <span className={label}>Mobile</span>
              <input className={input} type="tel" inputMode="numeric" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" />
            </label>
            <label className="block">
              <span className={label}>Email</span>
              <input className={input} type="email" value={form.email} onChange={set('email')} placeholder="optional" />
            </label>
            <label className="block">
              <span className={label}>What is it for?</span>
              <input className={input} value={form.purpose} onChange={set('purpose')} placeholder="e.g. Urbania Bengaluru → Mysore, 25 Dec" maxLength={200} />
            </label>
            <label className="block">
              <span className={label}>Booking ID (optional)</span>
              <input className={input} value={form.bookingId} onChange={set('bookingId')} placeholder="NTT-20261202-AB12 — marks the booking paid" />
            </label>
            <label className="block">
              <span className={label}>Link valid for</span>
              <select className={input} value={form.expiresInDays} onChange={set('expiresInDays')}>
                {[1, 3, 7, 15, 30].map((d) => (
                  <option key={d} value={d}>
                    {d} day{d > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm text-asphalt/80">
              <input type="checkbox" checked={form.notify} onChange={set('notify')} />
              Also send the link by SMS / email from Razorpay
            </label>
          </div>

          {error && <p className="mt-3 text-sm font-medium text-amber-dark">{error}</p>}

          <button disabled={busy} className="mt-5 w-full rounded-full bg-asphalt py-3 font-display font-bold text-paper disabled:opacity-60">
            {busy ? 'Creating…' : amount > 0 ? `Generate link for ${formatINR(amount + fee)}` : 'Generate payment link'}
          </button>
        </form>

        {created && (
          <div className="mt-4 rounded-2xl border-2 border-route-green/40 bg-white p-5 shadow-ticket">
            <p className="text-xs font-semibold uppercase tracking-wide text-route-green">Link ready ✓</p>
            <p className="mt-1 font-display text-2xl font-bold text-asphalt">{formatINR(created.amount)}</p>
            <a href={created.url} target="_blank" rel="noreferrer" className="mt-2 block break-all text-sm font-semibold text-route-teal underline">
              {created.url}
            </a>
            <div className="mt-4 flex flex-wrap gap-2">
              <CopyButton text={created.url} />
              <a href={shareUrl(created)} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white">
                Send on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Recent links */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-asphalt">Recent links</h2>
          <button type="button" onClick={loadLinks} className="rounded-full border border-asphalt/20 bg-white px-3 py-1.5 text-xs font-semibold text-asphalt">
            Refresh status
          </button>
        </div>
        {listError && <p className="mb-3 text-sm text-amber-dark">{listError}</p>}
        {links === null ? (
          <p className="text-sm text-asphalt/50">Loading…</p>
        ) : links.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-asphalt/20 bg-white p-10 text-center text-sm text-asphalt/50">No payment links yet.</div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-asphalt/10 bg-white shadow-ticket">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-asphalt/10 text-xs uppercase tracking-wide text-asphalt/50">
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">For</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {links.map((l) => (
                  <tr key={l.id} className="border-b border-asphalt/5 align-top">
                    <td className="px-4 py-3">
                      <div className="font-medium text-asphalt">{l.customer || '—'}</div>
                      {l.phone && <div className="text-xs text-asphalt/60">+91 {l.phone}</div>}
                      <div className="text-xs text-asphalt/40">{l.createdAt && new Date(l.createdAt).toLocaleString('en-IN')}</div>
                    </td>
                    <td className="px-4 py-3 text-asphalt/70">
                      {l.purpose || '—'}
                      {l.bookingId && <div className="text-xs text-asphalt/50">Booking {l.bookingId}</div>}
                    </td>
                    <td className="px-4 py-3 font-semibold text-asphalt">
                      {formatINR(l.amount)}
                      {l.fee > 0 && <div className="text-[11px] font-normal text-asphalt/50">incl. {formatINR(l.fee)} fee</div>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-1 text-xs font-semibold ${STATUS_STYLES[l.status] || STATUS_STYLES.created}`}>
                        {STATUS_LABEL[l.status] || l.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        {(l.status === 'created' || l.status === 'partially_paid') && (
                          <>
                            <CopyButton text={l.url} />
                            <a href={shareUrl(l)} target="_blank" rel="noreferrer" className="rounded-full border border-asphalt/20 px-3 py-1.5 text-xs font-semibold text-asphalt">
                              WhatsApp
                            </a>
                            <button type="button" onClick={() => cancel(l)} className="rounded-full border border-asphalt/20 px-3 py-1.5 text-xs font-semibold text-asphalt/60">
                              Cancel
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
