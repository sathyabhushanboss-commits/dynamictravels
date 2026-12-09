// Homepage booking shortcuts: fill in the booking form and scroll to it
// WITHOUT putting ?tripType=…&drop=… into the URL (cleaner URLs for SEO).
// Old query links (/?tripType=outstation&drop=Mysore#book) still work:
// SearchForm reads those on load.

export const PREFILL_EVENT = 'dt:prefill-booking';

export function prefillBooking({ tripType, drop } = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { tripType, drop } }));
  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
}
