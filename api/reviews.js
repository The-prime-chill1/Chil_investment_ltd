import { randomUUID } from 'node:crypto';
import { allowWrite, clientAddress, json, readBody } from '../server/http.js';
import { reviewStore } from '../server/review-store.js';

const restricted = /https?:\/\/|www\.|[^\s@]+@[^\s@]+\.[a-z]{2,}|(?:\+?\d[\s()-]*){8,}|\b(?:guaranteed returns?|projected profits?|high yields?|worth (?:double|triple)|(?:doubled|tripled) in value)\b/i;

export default async function reviews(request, response, environment = process.env, fetcher = fetch) {
  const store = reviewStore(environment, fetcher);
  if (request.method === 'GET') {
    if (!store) return json(response, 200, { canPublish: false, reviews: [] });
    try { return json(response, 200, { canPublish: true, reviews: await store.list() }); }
    catch { return json(response, 503, { error: 'New reviews could not be loaded.' }); }
  }
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST');
    return json(response, 405, { error: 'Method not allowed.' });
  }
  if (!store) return json(response, 503, { error: 'Online review publishing is not yet available.' });
  if (!allowWrite(request)) return json(response, 403, { error: 'Submit reviews from the CHIL website.' });

  let body;
  try { body = await readBody(request); } catch { return json(response, 400, { error: 'Invalid review.' }); }
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const quote = typeof body?.quote === 'string' ? body.quote.trim() : '';
  const score = body?.score;
  if (body?.consent !== true || name.length > 65 || quote.length < 10 || quote.length > 1200 || !Number.isInteger(score) || score < 1 || score > 5) return json(response, 400, { error: 'Choose a rating, write a review of at least 10 characters and confirm publication.' });
  if (restricted.test(`${name}\n${quote}`)) return json(response, 400, { error: 'Remove contact information, links and investment performance claims before publishing.' });

  const review = { id: randomUUID(), name: name || 'Anonymous', quote, score, published: new Date().toISOString() };
  try {
    if (!(await store.save(review, clientAddress(request)))) return json(response, 429, { error: 'Please wait two minutes before publishing another review.' });
    return json(response, 201, { review });
  } catch { return json(response, 503, { error: 'Your review could not be confirmed. Refresh the page before trying again.' }); }
}
