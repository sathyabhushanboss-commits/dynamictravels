'use client';

import { useState } from 'react';

// Admin button: tells Bing & other IndexNow search engines about every page
// in the sitemap. Use it after deploying new blog posts or pages.
export default function IndexNowButton() {
  const [state, setState] = useState({ busy: false, msg: '', ok: null });

  async function submit() {
    setState({ busy: true, msg: '', ok: null });
    try {
      const res = await fetch('/api/admin/indexnow', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      const msg = data.ok ? `${data.count} pages sent. ${data.message}` : data.message || data.error || 'Submission failed.';
      setState({ busy: false, msg, ok: !!data.ok });
    } catch {
      setState({ busy: false, msg: 'Network error. Try again.', ok: false });
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={submit}
        disabled={state.busy}
        title="Send all site pages to Bing and other IndexNow search engines"
        className="rounded-full border border-route-teal/40 px-4 py-2 text-sm font-semibold text-route-teal transition hover:bg-route-teal hover:text-white disabled:opacity-50"
      >
        {state.busy ? 'Sending…' : 'Notify Bing (IndexNow)'}
      </button>
      {state.msg && (
        <p className={`max-w-xs text-right text-xs ${state.ok ? 'text-route-teal' : 'text-red-600'}`}>{state.msg}</p>
      )}
    </div>
  );
}
