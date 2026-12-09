// IndexNow — tells Bing, Yandex, Seznam, Naver and other participating
// search engines about new or changed pages straight away.
// (Google does not use IndexNow; use Search Console for Google.)
//
// How it works: the key below is also saved as public/<key>.txt, so the
// search engines can confirm we own the site. Submitting sends the site's
// URLs to api.indexnow.org, which shares them with every participating engine.

import { SITE } from './site';
import sitemap from '@/app/sitemap';

export const INDEXNOW_KEY = '01478ef3f6ce347c03501f3d88748075';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const MESSAGES = {
  200: 'Submitted. Bing and the other IndexNow engines have the URLs.',
  202: 'Submitted. The key is still being checked; the URLs will be processed once it is confirmed.',
  400: 'IndexNow rejected the request as invalid.',
  403: `IndexNow could not verify the key. Make sure the site is deployed and ${SITE.url}/${INDEXNOW_KEY}.txt opens in a browser.`,
  422: `The URLs do not match the site address (${SITE.url}). Check NEXT_PUBLIC_SITE_URL.`,
  429: 'Too many submissions. Try again later.',
};

// Submit the given URLs, or every URL in the sitemap when none are given.
export async function submitToIndexNow(urls) {
  const urlList = (urls?.length ? urls : sitemap().map((e) => e.url)).slice(0, 10000);
  const host = new URL(SITE.url).host;

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host,
      key: INDEXNOW_KEY,
      keyLocation: `${SITE.url}/${INDEXNOW_KEY}.txt`,
      urlList,
    }),
  });

  return {
    ok: res.status === 200 || res.status === 202,
    status: res.status,
    count: urlList.length,
    message: MESSAGES[res.status] || `IndexNow answered with status ${res.status}.`,
  };
}
