// Conversion / engagement events for Google (gtag: Google Ads + GA4 when
// configured) and Meta Pixel (when NEXT_PUBLIC_META_PIXEL_ID is set).
// Safe to call anywhere: does nothing on the server or if a tag is missing.

export const GOOGLE_ADS_ID = 'AW-624365562';
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || '';
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '';

// Our event name → Meta standard event.
const META_EVENT = {
  phone_click: 'Contact',
  whatsapp_click: 'Contact',
  booking_submit: 'Lead',
};

export function track(name, params = {}) {
  if (typeof window === 'undefined') return;
  const page_path = window.location.pathname;
  try {
    window.gtag?.('event', name, { page_path, ...params });
  } catch {}
  const metaEvent = META_EVENT[name];
  if (metaEvent && META_PIXEL_ID) {
    try {
      window.fbq?.('track', metaEvent, { page_path, ...params });
    } catch {}
  }
}

// Classify a clicked link: tel / WhatsApp / directions, or null.
export function linkEvent(href = '') {
  if (href.startsWith('tel:')) return 'phone_click';
  if (/(^|\/\/)(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//.test(href) || href.startsWith('whatsapp:')) return 'whatsapp_click';
  if (/google\.[a-z.]+\/maps\/dir\//.test(href)) return 'directions_click';
  return null;
}
