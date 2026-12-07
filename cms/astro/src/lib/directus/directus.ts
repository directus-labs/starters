import {
  createDirectus,
  readItems,
  readItem,
  readSingleton,
  rest,
  createItem,
  uploadFiles,
  deleteFile,
  withToken,
  aggregate,
} from '@directus/sdk';
import type { RestClient } from '@directus/sdk';
import Queue from 'p-queue';
import type { Schema } from '@/types/directus-schema';

// Helper for retrying fetch requests
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const fetchRetry = async (count: number, ...args: Parameters<typeof fetch>) => {
  const response = await fetch(...args);

  if (count > 2 || response.status !== 429) return response;

  console.warn(`[429] Too Many Requests (Attempt ${count + 1})`);

  await sleep(500);

  return fetchRetry(count + 1, ...args);
};

// Queue for rate-limited requests
const queue = new Queue({
  intervalCap: 10,
  interval: 500,
  carryoverConcurrencyCount: true,
});

const directusUrl = import.meta.env.PUBLIC_DIRECTUS_URL as string;

// Cloudflare Workers cancel a request that waits on another request's timer, so the shared queue is skipped there.
const isCloudflareWorker = typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers';

const directus = createDirectus<Schema>(directusUrl, {
  globals: {
    fetch: (...args) => (isCloudflareWorker ? fetchRetry(0, ...args) : queue.add(() => fetchRetry(0, ...args))),
  },
}).with(rest());

export const useDirectus = () => ({
  directus: directus as RestClient<Schema>,
  readItems,
  readItem,
  readSingleton,
  createItem,
  uploadFiles,
  deleteFile,
  withToken,
  aggregate,
});
