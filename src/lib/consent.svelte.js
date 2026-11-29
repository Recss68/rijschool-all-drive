// The visitor's cookie choice, stored in localStorage. `null` = not chosen yet (show the banner).
// One choice covers Google Analytics and Google Ads measurement (see gtag.js).
import { loadGtag, revokeGtag, gtagPageView } from '$lib/gtag.js';

// v2 since ad measurement was added: a v1 choice only covered analytics, so those visitors
// are asked again (until then their old choice still applies to analytics).
const KEY = 'alldrive-consent-v2';
const OLD_KEY = 'alldrive-consent-v1';

/** @param {string} key */
function read(key) {
	try {
		return JSON.parse(localStorage.getItem(key) ?? 'null');
	} catch {
		return null;
	}
}

export const consent = $state({ analytics: null, open: false });

/** Reads the stored choice and loads analytics when it was accepted. */
export function initConsent() {
	const stored = read(KEY);
	const old = stored ? null : read(OLD_KEY);
	consent.analytics = stored?.analytics ?? old?.analytics ?? null;
	consent.open = !stored;
	if (consent.analytics) {
		// a v1 choice never covered ads
		loadGtag({ ads: Boolean(stored) });
		gtagPageView();
	}
}

/** @param {boolean} analytics */
export function setConsent(analytics) {
	consent.analytics = analytics;
	consent.open = false;
	try {
		localStorage.setItem(KEY, JSON.stringify({ analytics, date: Date.now() }));
		localStorage.removeItem(OLD_KEY);
	} catch {
		// private mode: the choice holds for this visit only
	}
	if (analytics) {
		loadGtag();
		gtagPageView();
	} else {
		revokeGtag();
		// remove Google Analytics (_ga) and Google Ads (_gcl) cookies set earlier on this domain
		for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim())) {
			if (name.startsWith('_ga') || name.startsWith('_gcl')) {
				document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, '')}`;
				document.cookie = `${name}=; Max-Age=0; path=/`;
			}
		}
	}
}

export const openConsentSettings = () => (consent.open = true);
