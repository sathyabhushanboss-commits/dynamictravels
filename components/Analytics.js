'use client';

// Third-party tags, loaded with next/script so they never block rendering:
//  - Google tag (gtag.js) for Google Ads AW-624365562 (always), plus GA4 when
//    NEXT_PUBLIC_GA4_ID is set.
//  - Meta Pixel, only when NEXT_PUBLIC_META_PIXEL_ID is set.
// Also sends click events for phone, WhatsApp and Google Maps directions
// links site-wide (lib/track.js), and a Meta PageView on client-side route
// changes (the first PageView comes from the pixel's own base code).

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { GOOGLE_ADS_ID, GA4_ID, META_PIXEL_ID, linkEvent, track } from '@/lib/track';

export default function Analytics() {
  const pathname = usePathname();
  const firstPath = useRef(true);

  // Meta PageView on client-side navigation only (no double count on load).
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (META_PIXEL_ID) window.fbq?.('track', 'PageView');
  }, [pathname]);

  // One delegated listener for every tel: / WhatsApp / directions link.
  useEffect(() => {
    function onClick(e) {
      const a = e.target?.closest?.('a[href]');
      if (!a) return;
      const name = linkEvent(a.getAttribute('href') || '');
      if (name) track(name, { link_url: a.href });
    }
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');${GA4_ID ? `\ngtag('config', '${GA4_ID}');` : ''}`}
      </Script>

      {META_PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
        </Script>
      )}
    </>
  );
}
