// JSON-LD builders. Everything is derived from the same data the pages render,
// so the structured data always matches the visible content.
import { m } from '$lib/paraglide/messages.js';
import { getLocale } from '$lib/paraglide/runtime';
import { business } from '$lib/data/business.js';
import { cities } from '$lib/data/cities';
import { pickByLocale } from '$lib/utils/get-localized-data';
import { absoluteUrl } from './url.js';
import { MAIN_PACKAGE_IDS } from '$lib/data/main-packages.js';
import packagesNl from '$lib/data/pricing-packages.nl.json';
import packagesEn from '$lib/data/pricing-packages.en.json';

export const ORG_ID = `${business.url}/#organization`;
export const WEBSITE_ID = `${business.url}/#website`;
export const PERSON_ID = `${business.url}/#head-instructor`;

const city = (c) => ({
	'@type': 'City',
	name: c.name,
	...(c.wikipedia && { sameAs: c.wikipedia }),
});

export function organization() {
	const packages = pickByLocale({ nl: packagesNl, en: packagesEn });
	const { team, openingHours, area } = business;
	return {
		'@context': 'https://schema.org',
		'@type': ['DrivingSchool', 'LocalBusiness'],
		'@id': ORG_ID,
		name: business.name,
		alternateName: business.alternateNames,
		url: absoluteUrl('/'),
		logo: business.url + business.logo,
		image: `${business.url}/images/og-rijschool-all-drive.jpg`,
		description: m.meta_home_description(),
		telephone: business.phone,
		email: business.email,
		priceRange: '€€',
		currenciesAccepted: 'EUR',
		address: {
			'@type': 'PostalAddress',
			streetAddress: area.street,
			postalCode: area.postcode,
			addressLocality: area.locality,
			addressRegion: area.region,
			addressCountry: area.country,
		},
		geo: { '@type': 'GeoCoordinates', ...area.geo },
		areaServed: cities.map(city),
		openingHoursSpecification: {
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: openingHours.days.map((d) => `https://schema.org/${dayNames[d]}`),
			opens: openingHours.opens,
			closes: openingHours.closes,
		},
		contactPoint: {
			'@type': 'ContactPoint',
			telephone: business.phone,
			email: business.email,
			contactType: 'customer service',
			availableLanguage: business.lessonLanguages,
			areaServed: 'NL',
		},
		availableLanguage: business.lessonLanguages,
		sameAs: [
			business.googleBusinessUrl,
			business.social.instagram,
			business.social.tiktok,
			business.kvkUrl,
		].filter(Boolean),
		identifier: {
			'@type': 'PropertyValue',
			propertyID: 'KvK',
			value: business.kvk,
		},
		numberOfEmployees: { '@type': 'QuantitativeValue', value: team.size },
		employee: { '@id': PERSON_ID },
		hasMap: business.googleBusinessUrl,
		...(business.reviews && {
			// the Google reviews as shown on the site (AI assistants read this; Google itself
			// shows no stars for a business rating its own profile)
			aggregateRating: {
				'@type': 'AggregateRating',
				ratingValue: business.reviews.rating,
				reviewCount: business.reviews.count,
				bestRating: 5,
			},
		}),
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: m.home_packages_heading(),
			itemListElement: MAIN_PACKAGE_IDS.map((id) => packages.find((p) => p.id === id)).map(
				(pkg) => ({
					'@type': 'Offer',
					name: pkg.title,
					price: pkg.price,
					priceCurrency: 'EUR',
					url: absoluteUrl('/prijzen'),
					description: m.schema_offer_description({ count: pkg.lessons }),
					itemOffered: { '@type': 'Service', name: pkg.title },
				})
			),
		},
	};
}

const dayNames = {
	Mo: 'Monday',
	Tu: 'Tuesday',
	We: 'Wednesday',
	Th: 'Thursday',
	Fr: 'Friday',
	Sa: 'Saturday',
	Su: 'Sunday',
};

/**
 * @param {{ name: string, path: string }[]} items Dutch base paths; Home is added automatically
 */
export function breadcrumbs(items) {
	const list = [{ name: m.header_home(), path: '/' }, ...items];
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: list.map((item, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: item.name,
			...(item.path && { item: absoluteUrl(item.path) }),
		})),
	};
}

/**
 * @param {{ name: string, description: string, path: string, serviceType?: string, cityData?: any, areaCities?: any[], offers?: any }} opts
 *   areaCities: the cities where this service is given (default: all)
 */
export function service({
	name,
	description,
	path,
	serviceType,
	cityData,
	areaCities = cities,
	offers,
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name,
		description,
		url: absoluteUrl(path),
		...(serviceType && { serviceType }),
		provider: { '@id': ORG_ID },
		areaServed: cityData ? city(cityData) : areaCities.map(city),
		availableLanguage: business.lessonLanguages,
		...(offers && { offers }),
	};
}

/** @param {{ q: string, a: string }[]} faq */
export function faqPage(faq) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faq.map(({ q, a }) => ({
			'@type': 'Question',
			name: q,
			acceptedAnswer: { '@type': 'Answer', text: a },
		})),
	};
}

/** WebPage for /prijzen with the date the prices were last changed. */
export function pricesPage() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		name: m.meta_prijzen_title(),
		url: absoluteUrl('/prijzen'),
		dateModified: business.pricesUpdated,
		about: { '@id': ORG_ID },
	};
}

/** OfferCatalog of the single rates (/losse-tarieven), matching the visible table. */
export function singleRatesCatalog(labels) {
	return {
		'@context': 'https://schema.org',
		'@type': 'OfferCatalog',
		name: m.rates_heading(),
		url: absoluteUrl('/losse-tarieven'),
		itemListElement: business.singleRates.map((id) => ({
			'@type': 'Offer',
			name: labels[id],
			price: business.prices[id],
			priceCurrency: 'EUR',
			seller: { '@id': ORG_ID },
		})),
	};
}

/** The site itself, so search engines show "Rijschool All Drive" as the site name. */
export function website() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': WEBSITE_ID,
		name: business.name,
		alternateName: business.alternateNames,
		url: business.url,
		inLanguage: ['nl', 'en'],
		publisher: { '@id': ORG_ID },
	};
}

/** The head instructor: the only team member who is named (privacy). */
export function headInstructor() {
	const { name, yearsExperience } = business.team.headInstructor;
	const en = getLocale() === 'en';
	return {
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': PERSON_ID,
		name,
		jobTitle: en ? 'Head instructor' : 'Hoofdinstructeur',
		description: en
			? `Head instructor at ${business.name}, with ${yearsExperience} years of experience in driving instruction.`
			: `Hoofdinstructeur bij ${business.name}, met ${yearsExperience} jaar ervaring in het rijonderwijs.`,
		worksFor: { '@id': ORG_ID },
		knowsLanguage: business.lessonLanguages,
	};
}

/** The about page, pointing at the school and its head instructor. */
export function aboutPage() {
	return {
		'@context': 'https://schema.org',
		'@type': 'AboutPage',
		name: m.meta_overons_title(),
		url: absoluteUrl('/over-ons'),
		about: { '@id': ORG_ID },
		mainEntity: { '@id': PERSON_ID },
		isPartOf: { '@id': WEBSITE_ID },
	};
}

/**
 * An information article (the /[page=info] pages).
 * @param {{ title: string, description: string, path: string, updated: string }} opts
 */
export function article({ title, description, path, updated }) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: title,
		description,
		url: absoluteUrl(path),
		mainEntityOfPage: absoluteUrl(path),
		dateModified: updated,
		inLanguage: getLocale(),
		author: { '@id': ORG_ID },
		publisher: { '@id': ORG_ID },
		isPartOf: { '@id': WEBSITE_ID },
	};
}
