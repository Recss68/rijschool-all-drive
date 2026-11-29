// Google Analytics 4 with Consent Mode v2 (basic): gtag.js is only loaded after the visitor
// accepts cookies. Until then nothing is sent to Google. Accepting also grants ad measurement
// (ad_storage, ad_user_data), so Google Ads can count which ad clicks lead to an enquiry via the
// GA4 key events. Ad personalisation (remarketing) always stays denied.
import { business } from '$lib/data/business.js';

let loaded = false;
// false after a revoke: no more hits on this page view, even though gtag.js stays loaded
let granted = false;

function gtag() {
	window.dataLayer.push(arguments);
}

/**
 * Loads gtag.js once, with analytics granted and personalisation denied. When it is already
 * loaded (the visitor changes their choice), the consent state is updated instead.
 * @param {{ ads?: boolean }} [options] ads: also grant ad measurement
 */
export function loadGtag({ ads = true } = {}) {
	if (typeof window === 'undefined') return;
	granted = true;
	const adState = ads ? 'granted' : 'denied';
	const state = { analytics_storage: 'granted', ad_storage: adState, ad_user_data: adState };
	if (loaded) {
		gtag('consent', 'update', state);
		return;
	}
	loaded = true;
	window.dataLayer = window.dataLayer || [];
	window.gtag = gtag;
	gtag('consent', 'default', { ...state, ad_personalization: 'denied' });
	gtag('js', new Date());
	// Page views are sent manually, so SvelteKit's client-side navigation is counted too
	gtag('config', business.analytics.ga4Id, { send_page_view: false, anonymize_ip: true });

	const script = document.createElement('script');
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${business.analytics.ga4Id}`;
	document.head.appendChild(script);
}

/** Revoke: tell gtag to stop using cookies for the rest of this page view. */
export function revokeGtag() {
	if (!loaded) return;
	granted = false;
	gtag('consent', 'update', {
		analytics_storage: 'denied',
		ad_storage: 'denied',
		ad_user_data: 'denied',
	});
}

export function gtagPageView() {
	if (!granted) return;
	gtag('event', 'page_view', {
		page_location: location.href,
		page_path: location.pathname + location.search,
		page_title: document.title,
	});
}

/** Sends an event if the visitor consented. */
export function gtagEvent(name, params = {}) {
	if (granted) gtag('event', name, params);
}
