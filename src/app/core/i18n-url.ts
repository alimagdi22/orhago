/**
 * Language in the URL (QA F31): English lives at "/...", Arabic at "/ar/...".
 *
 * "/ar" is a router BASE PATH (APP_BASE_HREF), not a route. `router.url`, routerLink and
 * router.navigate() never see it, so the same routes serve both languages and every unprefixed
 * link keeps working (Wego -> /flight-checkout, payment gateway -> /paymentresult).
 * <base href="/"> stays as is, so assets still load from the root.
 */
export type SiteLang = 'en' | 'ar';

/** Public origin for canonical / hreflang / sitemap links. */
export const SITE_ORIGIN = 'https://orhas.com';

const ARABIC_BASE = '/ar';

/** Links that other systems open (Wego, payment gateways): never rewrite these URLs. */
const EXTERNAL_ENTRY_PATHS = /^\/(flight-checkout|hotels-checkout|paymentresult)(\/|$)/i;

export function isArabicPath(pathname: string): boolean {
  return pathname === ARABIC_BASE || pathname.startsWith(`${ARABIC_BASE}/`);
}

export function routerBaseHref(pathname: string): string {
  return isArabicPath(pathname) ? ARABIC_BASE : '/';
}

/** "/hotels" <-> "/ar/hotels". Accepts a path with or without the prefix. */
export function pathForLang(pathname: string, lang: SiteLang): string {
  const bare = (isArabicPath(pathname) ? pathname.slice(ARABIC_BASE.length) : pathname) || '/';
  if (lang === 'en') return bare;
  return bare === '/' ? ARABIC_BASE : ARABIC_BASE + bare;
}

/**
 * Visitors who already chose Arabic keep getting Arabic on "/...". Show them the "/ar" address
 * without a reload. Must run before Angular starts, because the router reads the base path once.
 */
export function showArabicUrlForSavedLanguage(): void {
  try {
    const { pathname, search, hash } = window.location;
    const savedArabic = (localStorage.getItem('lang') || '').toLowerCase().startsWith('ar');
    if (!savedArabic || isArabicPath(pathname) || EXTERNAL_ENTRY_PATHS.test(pathname)) return;
    history.replaceState(history.state, '', pathForLang(pathname, 'ar') + search + hash);
  } catch {
    // storage blocked: the page simply opens in English
  }
}

// /flight-results/:language/:currency/:pos/:type/:flights/:searchId/...
const FLIGHT_RESULTS = /(^|\/)flight-results\/(?:ar|en)\/((?:[^/]+\/){4})[^/?#]+/i;
// /hotels-results/:language/:currency/:pos/:searchId/...
const HOTEL_RESULTS = /(^|\/)hotels-results\/(?:ar|en)\/((?:[^/]+\/){2})[^/?#]+/i;

/**
 * Results URLs carry the search language too. Switch it, and give the search a new ID: the API
 * polls results by ID only, so the old ID could return the previous language's results.
 * Any other URL is returned unchanged.
 */
export function searchUrlForLang(
  url: string,
  lang: SiteLang,
  newId: { flight: () => string; hotel: () => string },
): string {
  return url
    .replace(FLIGHT_RESULTS, (_, start, middle) => `${start}flight-results/${lang}/${middle}${newId.flight()}`)
    .replace(HOTEL_RESULTS, (_, start, middle) => `${start}hotels-results/${lang}/${middle}${newId.hotel()}`);
}
