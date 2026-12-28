const SITE_URLS = {
	GLOBAL: 'https://www.lexvuip.com',
	IN: 'https://www.lexvuip.in',
};

const LANGUAGES = {
	GLOBAL: 'en-US',
	IN: 'en-IN',
};

/**
 * Canonical path plus hreflang alternates for routes that exist per region.
 * Global-only and India-only routes receive only their own language entry,
 * so we never point Google at a regional URL that returns 404.
 */
export function regionalAlternates(path, { global = true, india = true } = {}) {
	const suffix = path === '/' ? '' : path;
	const languages = {};

	if (global) {
		languages[LANGUAGES.GLOBAL] = `${SITE_URLS.GLOBAL}${suffix}`;
		languages['x-default'] = `${SITE_URLS.GLOBAL}${suffix}`;
	}
	if (india) {
		languages[LANGUAGES.IN] = `${SITE_URLS.IN}${suffix}`;
	}

	return { canonical: path, languages };
}
