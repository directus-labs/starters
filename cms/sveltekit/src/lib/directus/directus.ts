import {
	createDirectus,
	readItems,
	readItem,
	readSingleton,
	rest,
	createItem,
	uploadFiles,
	withToken
} from '@directus/sdk';
import Queue from 'p-queue';
import type { Schema } from '../types/directus-schema';
import { PUBLIC_DIRECTUS_URL } from '$env/static/public';
import { getRequestEvent } from '$app/server';
import { browser } from '$app/environment';

const getFetchFn = () => {
	try {
		if (!browser) return getRequestEvent().fetch;
		return globalThis.fetch;
	} catch {
		return globalThis.fetch;
	}
};

// Helper for retrying fetch requests
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const fetchRetry = async (count: number, ...args: any[]) => {
	const fetch = getFetchFn();
	const response = await fetch(...(args as Parameters<typeof fetch>));

	if (count > 2 || response.status !== 429) return response;

	console.warn(`[429] Too Many Requests (Attempt ${count + 1})`);

	await sleep(500);

	return fetchRetry(count + 1, ...args);
};

// Queue for rate-limited requests
const queue = new Queue({ intervalCap: 10, interval: 500, carryoverConcurrencyCount: true });

const directusUrl = PUBLIC_DIRECTUS_URL;

// Cloudflare Workers cancel a request that waits on another request's timer, so the shared queue is skipped there.
const isCloudflareWorker =
	typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers';

const getDirectus = () => {
	const directus = createDirectus<Schema>(directusUrl, {
		globals: {
			fetch: (...args) =>
				isCloudflareWorker ? fetchRetry(0, ...args) : queue.add(() => fetchRetry(0, ...args))
		}
	}).with(rest());

	return directus;
};

export const useDirectus = () => ({
	// directus: directus as RestClient<Schema>,
	getDirectus: getDirectus,
	readItems,
	readItem,
	readSingleton,
	createItem,
	uploadFiles,
	withToken
});
