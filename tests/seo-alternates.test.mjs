import assert from 'node:assert/strict';
import test from 'node:test';
import { loadAppModule } from './helpers/render-module.mjs';

const GLOBAL_URL = 'https://www.lexvuip.com';
const INDIA_URL = 'https://www.lexvuip.in';

const SHARED_PAGES = [
	['src/app/page.js', '/'],
	['src/app/about/page.js', '/about'],
	['src/app/services/page.js', '/services'],
	['src/app/contact/page.js', '/contact'],
	['src/app/blog/page.js', '/blog'],
	['src/app/security/page.js', '/security'],
	['src/app/founder/page.js', '/founder'],
	['src/app/llm-info/page.js', '/llm-info'],
	['src/app/privacy-policy/page.js', '/privacy-policy'],
	['src/app/terms-of-service/page.js', '/terms-of-service'],
	['src/app/cookie-policy/page.js', '/cookie-policy'],
	['src/app/service/ipsolutions/page.js', '/service/ipsolutions'],
	['src/app/service/Patent-Drawings/page.js', '/service/Patent-Drawings'],
	['src/app/blog/[slug]/page.js', '/blog/ip-fundamentals-part-8-what-happens-after-you-file-a-patent-application'],
];

const GLOBAL_ONLY_PAGES = [
	['src/app/patent-drawing-cost/page.js', '/patent-drawing-cost'],
	['src/app/service/paralegalsolutions/page.js', '/service/paralegalsolutions'],
	['src/app/service/customsolutions/page.js', '/service/customsolutions'],
];

async function alternatesFor(region, file, route) {
	process.env.NEXT_PUBLIC_REGION = region;
	const mod = loadAppModule(file);
	if (mod.generateMetadata) {
		const params = route.startsWith('/blog/')
			? { slug: route.split('/').pop() }
			: undefined;
		return (await mod.generateMetadata(params ? { params } : {})).alternates;
	}
	return mod.metadata.alternates;
}

test('shared pages declare reciprocal en-US, en-IN and x-default hreflang on both domains', async () => {
	for (const [file, route] of SHARED_PAGES) {
		const suffix = route === '/' ? '' : route;
		const expected = {
			canonical: route,
			languages: {
				'en-US': `${GLOBAL_URL}${suffix}`,
				'en-IN': `${INDIA_URL}${suffix}`,
				'x-default': `${GLOBAL_URL}${suffix}`,
			},
		};
		for (const region of ['GLOBAL', 'IN']) {
			assert.deepEqual(await alternatesFor(region, file, route), expected, `${region} ${route}`);
		}
	}
});

test('global-only pages never advertise an India URL', async () => {
	for (const [file, route] of GLOBAL_ONLY_PAGES) {
		const alternates = await alternatesFor('GLOBAL', file, route);
		assert.deepEqual(alternates, {
			canonical: route,
			languages: {
				'en-US': `${GLOBAL_URL}${route}`,
				'x-default': `${GLOBAL_URL}${route}`,
			},
		}, route);
	}

	process.env.NEXT_PUBLIC_REGION = 'GLOBAL';
	const { generateMetadata: drawingMetadata } = loadAppModule('src/app/service/ipsolutions/[slug]/page.js');
	const drawing = await drawingMetadata({ params: { slug: 'utility-patent-drawings' } });
	assert.deepEqual(drawing.alternates.languages, {
		'en-US': `${GLOBAL_URL}/service/ipsolutions/utility-patent-drawings`,
		'x-default': `${GLOBAL_URL}/service/ipsolutions/utility-patent-drawings`,
	});
});

test('India-only service pages never advertise a global URL', async () => {
	process.env.NEXT_PUBLIC_REGION = 'IN';
	const { generateMetadata } = loadAppModule('src/app/service/ipsolutions/[slug]/page.js');
	const route = '/service/ipsolutions/patent-filing';
	const alternates = (await generateMetadata({ params: { slug: 'patent-filing' } })).alternates;
	assert.deepEqual(alternates, {
		canonical: route,
		languages: { 'en-IN': `${INDIA_URL}${route}` },
	});
});
