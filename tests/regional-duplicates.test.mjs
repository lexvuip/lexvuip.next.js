import assert from 'node:assert/strict';
import test from 'node:test';
import { loadAppModule } from './helpers/render-module.mjs';

test('no blog article is word-for-word identical on both regional domains', () => {
	process.env.NEXT_PUBLIC_REGION = 'GLOBAL';
	const globalPosts = loadAppModule('src/data/blogs.js').blogs;
	process.env.NEXT_PUBLIC_REGION = 'IN';
	const indiaPosts = loadAppModule('src/data/blogs.js').blogs;

	assert.equal(globalPosts.length, 21);
	assert.equal(indiaPosts.length, 21);
	for (const post of globalPosts) {
		const counterpart = indiaPosts.find((entry) => entry.slug === post.slug);
		assert.ok(counterpart, post.slug + ' exists in both regions');
		assert.notDeepEqual(post.content, counterpart.content, post.slug + ' duplicates the other domain');
	}
});
