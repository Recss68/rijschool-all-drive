<footer class="section">
	<div class="section-inner">
		<div class="footer-heading">
			<picture>
				<source srcset="/images/ad_long_white.avif" type="image/avif" />
				<source srcset="/images/ad_long_white.webp" type="image/webp" />
				<img
					src="/images/ad_long_white.png"
					width="640"
					height="357"
					alt={m.alt_logo()}
					loading="lazy"
				/>
			</picture>
			<p>
				{m.footer_about_text()}
			</p>
		</div>

		<div class="quick-menu-1">
			<h2>{m.footer_quick_links_heading()}</h2>
			<ul>
				<li><a href={localizeHref('/')}>{m.header_home()}</a></li>
				<li><a href={localizeHref('/over-ons')}>{m.header_about()}</a></li>
				<li><a href={localizeHref('/prijzen')}>{m.header_prices()}</a></li>
				<li><a href={localizeHref('/losse-tarieven')}>{m.header_rates()}</a></li>
				<li><a href={localizeHref('/contact')}>{m.header_contact()}</a></li>
				<li><a href={localizeHref('/privacy')}>{m.footer_privacy()}</a></li>
				<li><a href={localizeHref('/algemene-voorwaarden')}>{m.footer_terms()}</a></li>
			</ul>
		</div>

		<div class="quick-menu-cities">
			<h2>{m.footer_cities_heading()}</h2>
			<ul>
				{#each siteLinks.cities as city (city.slug)}
					<li>
						<a href={localizeHref(`/rijschool-${city.slug}`)}
							>{m.city_hero_title({ city: city.name })}</a
						>
					</li>
				{/each}
			</ul>
		</div>

		<div class="quick-menu-info">
			<h2>{m.footer_info_heading()}</h2>
			<ul>
				{#each siteLinks.infoPages as info (info.slug)}
					<li><a href={localizeHref(`/${info.slug}`)}>{pickByLocale(info)}</a></li>
				{/each}
			</ul>
		</div>

		<div class="quick-menu-services">
			<h2>{m.footer_services_heading()}</h2>
			<ul>
				{#each siteLinks.services as service (service.slug)}
					<li>
						<a href={localizeHref(`/${service.slug}`)}>{pickByLocale(service)}</a>
					</li>
				{/each}
			</ul>
		</div>

		<div class="quick-menu-2">
			<h2>{m.footer_contact_heading()}</h2>
			<ul>
				<li><a href="tel:{business.phone}" title="Bel ons">{business.phoneDisplay}</a></li>
				<li>
					<a href="mailto:{business.email}" title="Stuur een e-mail">{business.email}</a>
				</li>
				<li>{m.footer_area()}</li>
			</ul>
		</div>

		<div class="quick-menu-3">
			<h2>{m.footer_hours_heading()}</h2>
			<ul>
				<li>{m.footer_hours_weekdays()}</li>
				<li>{m.footer_hours_saturday()}</li>
				<li>{m.footer_hours_sunday()}</li>
			</ul>
			{#if social.instagram || social.tiktok}
				<div class="menu-icons">
					{#if social.instagram}
						<a href={social.instagram}>
							<svg viewBox="0 0 24 24" fill="#D1D5DC" xmlns="http://www.w3.org/2000/svg"
								><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g
									id="SVGRepo_tracerCarrier"
									stroke-linecap="round"
									stroke-linejoin="round"
								></g><g id="SVGRepo_iconCarrier">
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z"
										fill="#D1D5DC"><title>Instagram page</title></path
									>
									<path
										d="M18 5C17.4477 5 17 5.44772 17 6C17 6.55228 17.4477 7 18 7C18.5523 7 19 6.55228 19 6C19 5.44772 18.5523 5 18 5Z"
										fill="#D1D5DC"
									></path>
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M1.65396 4.27606C1 5.55953 1 7.23969 1 10.6V13.4C1 16.7603 1 18.4405 1.65396 19.7239C2.2292 20.8529 3.14708 21.7708 4.27606 22.346C5.55953 23 7.23969 23 10.6 23H13.4C16.7603 23 18.4405 23 19.7239 22.346C20.8529 21.7708 21.7708 20.8529 22.346 19.7239C23 18.4405 23 16.7603 23 13.4V10.6C23 7.23969 23 5.55953 22.346 4.27606C21.7708 3.14708 20.8529 2.2292 19.7239 1.65396C18.4405 1 16.7603 1 13.4 1H10.6C7.23969 1 5.55953 1 4.27606 1.65396C3.14708 2.2292 2.2292 3.14708 1.65396 4.27606ZM13.4 3H10.6C8.88684 3 7.72225 3.00156 6.82208 3.0751C5.94524 3.14674 5.49684 3.27659 5.18404 3.43597C4.43139 3.81947 3.81947 4.43139 3.43597 5.18404C3.27659 5.49684 3.14674 5.94524 3.0751 6.82208C3.00156 7.72225 3 8.88684 3 10.6V13.4C3 15.1132 3.00156 16.2777 3.0751 17.1779C3.14674 18.0548 3.27659 18.5032 3.43597 18.816C3.81947 19.5686 4.43139 20.1805 5.18404 20.564C5.49684 20.7234 5.94524 20.8533 6.82208 20.9249C7.72225 20.9984 8.88684 21 10.6 21H13.4C15.1132 21 16.2777 20.9984 17.1779 20.9249C18.0548 20.8533 18.5032 20.7234 18.816 20.564C19.5686 20.1805 20.1805 19.5686 20.564 18.816C20.7234 18.5032 20.8533 18.0548 20.9249 17.1779C20.9984 16.2777 21 15.1132 21 13.4V10.6C21 8.88684 20.9984 7.72225 20.9249 6.82208C20.8533 5.94524 20.7234 5.49684 20.564 5.18404C20.1805 4.43139 19.5686 3.81947 18.816 3.43597C18.5032 3.27659 18.0548 3.14674 17.1779 3.0751C16.2777 3.00156 15.1132 3 13.4 3Z"
										fill="#D1D5DC"
									></path>
								</g></svg
							>
						</a>
					{/if}
					{#if social.tiktok}
						<a href={social.tiktok}>
							<svg
								fill="#D1D5DC"
								viewBox="0 0 32 32"
								version="1.1"
								xmlns="http://www.w3.org/2000/svg"
								><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g
									id="SVGRepo_tracerCarrier"
									stroke-linecap="round"
									stroke-linejoin="round"
								></g><g id="SVGRepo_iconCarrier">
									<title>TikTok page</title>
									<path
										d="M16.656 1.029c1.637-0.025 3.262-0.012 4.886-0.025 0.054 2.031 0.878 3.859 2.189 5.213l-0.002-0.002c1.411 1.271 3.247 2.095 5.271 2.235l0.028 0.002v5.036c-1.912-0.048-3.71-0.489-5.331-1.247l0.082 0.034c-0.784-0.377-1.447-0.764-2.077-1.196l0.052 0.034c-0.012 3.649 0.012 7.298-0.025 10.934-0.103 1.853-0.719 3.543-1.707 4.954l0.020-0.031c-1.652 2.366-4.328 3.919-7.371 4.011l-0.014 0c-0.123 0.006-0.268 0.009-0.414 0.009-1.73 0-3.347-0.482-4.725-1.319l0.040 0.023c-2.508-1.509-4.238-4.091-4.558-7.094l-0.004-0.041c-0.025-0.625-0.037-1.25-0.012-1.862 0.49-4.779 4.494-8.476 9.361-8.476 0.547 0 1.083 0.047 1.604 0.136l-0.056-0.008c0.025 1.849-0.050 3.699-0.050 5.548-0.423-0.153-0.911-0.242-1.42-0.242-1.868 0-3.457 1.194-4.045 2.861l-0.009 0.030c-0.133 0.427-0.21 0.918-0.21 1.426 0 0.206 0.013 0.41 0.037 0.61l-0.002-0.024c0.332 2.046 2.086 3.59 4.201 3.59 0.061 0 0.121-0.001 0.181-0.004l-0.009 0c1.463-0.044 2.733-0.831 3.451-1.994l0.010-0.018c0.267-0.372 0.45-0.822 0.511-1.311l0.001-0.014c0.125-2.237 0.075-4.461 0.087-6.698 0.012-5.036-0.012-10.060 0.025-15.083z"
									></path>
								</g></svg
							>
						</a>
					{/if}
				</div>
			{/if}
		</div>

		<div class="footer-bottom">
			<p>{m.footer_rights()}</p>
			<p>
				{m.footer_kvk({ kvk: business.kvk })} ·
				<span class="address" translate="no"
					>{business.area.street}, {business.area.postcode} {business.area.locality}</span
				>
			</p>
			<p>
				<button type="button" class="cookie-settings" onclick={openConsentSettings}>
					{m.cookie_settings()}
				</button>
			</p>
			<p>{m.footer_credit_prefix()} <a href="https://devrec.nl">DevRec</a></p>
		</div>
	</div>
</footer>

<script>
	import { localizeHref } from '$lib/paraglide/runtime';
	import { m } from '$lib/paraglide/messages.js';
	import { business } from '$lib/data/business.js';
	import { openConsentSettings } from '$lib/consent.svelte.js';
	import { page } from '$app/state';
	import { pickByLocale } from '$lib/utils/get-localized-data';

	// from the root layout's server load: only names and links, not the pages themselves
	const siteLinks = $derived(page.data.siteLinks);

	const { social } = business;
</script>

<style>
	footer {
		background-color: var(--c-footer);
		padding-top: 0;
		padding-bottom: var(--space-6);
		h2 {
			color: var(--c-white);
			font-size: var(--fs-body-sm-mobile);
		}
		p,
		li {
			color: var(--c-text-lighter);
			font-size: var(--fs-label-s-mobile);
		}
		ul {
			list-style: none;
			padding-left: 0;
			li {
				line-height: var(--space-7);
				transition: color 0.2s ease-in-out;
				&:hover {
					color: var(--c-white);
				}
			}
		}
		.footer-heading {
			padding-bottom: var(--space-2);
			img {
				width: 70%;
				height: auto;
			}
		}
		.menu-icons {
			display: flex;
			gap: var(--space-3);
			svg {
				width: 40px;
				background-color: var(--c-footer-icons-bg);
				padding: var(--space-2);
				border-radius: var(--radius-round);
				transition: background-color 0.2s ease-in-out;
				&:hover {
					background-color: var(--c-accent);
				}
			}
		}
		.cookie-settings {
			background: none;
			border: 0;
			padding: var(--space-2) 0;
			font: inherit;
			color: inherit;
			text-decoration: underline;
			cursor: pointer;
			&:hover {
				color: var(--c-white);
			}
			&:focus-visible {
				outline: 2px solid var(--c-white);
				outline-offset: 2px;
			}
		}
		.footer-bottom {
			border-top: 1px solid var(--c-text);
			text-align: center;
			padding: var(--space-10) 0 var(--space-6) 0;
			line-height: 1.5;
			p {
				margin: var(--space-1) 0;
			}
			a {
				font-weight: var(--fw-bold);
			}
			/* on narrow screens the line breaks after the KvK number, not inside the address */
			.address {
				white-space: nowrap;
			}
		}
		@media (min-width: 1024px) {
			padding-top: var(--space-12);
			.section-inner {
				display: grid;
				grid-template-columns: 1.4fr repeat(3, 1fr);
				grid-template-areas:
					'brand links cities info'
					'brand contact hours services'
					'bottom bottom bottom bottom';
				column-gap: var(--space-12);

				.footer-heading {
					grid-area: brand;
				}
				.quick-menu-1 {
					grid-area: links;
				}
				.quick-menu-cities {
					grid-area: cities;
				}
				.quick-menu-info {
					grid-area: info;
				}
				.quick-menu-services {
					grid-area: services;
				}
				.quick-menu-2 {
					grid-area: contact;
				}
				.quick-menu-3 {
					grid-area: hours;
				}
				.footer-bottom {
					grid-area: bottom;
				}

				.quick-menu-1,
				.quick-menu-cities,
				.quick-menu-info {
					padding-top: var(--space-10);
				}

				picture img {
					width: 90%;
					height: auto;
				}
			}
		}
	}
</style>
