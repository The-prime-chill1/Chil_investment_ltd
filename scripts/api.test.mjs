import assert from 'node:assert/strict';
import { test } from 'node:test';
import chat from '../api/chat.js';
import reviews from '../api/reviews.js';

const reviewEnvironment = { UPSTASH_REDIS_REST_URL: 'https://store.example.test', UPSTASH_REDIS_REST_TOKEN: 'test-only' };
const draft = { quote: 'The team made the visit straightforward.', score: 4, name: '', consent: true };

async function call(handler, { method = 'GET', body, environment = {}, fetcher, address = '127.0.0.1', headers = {} } = {}) {
  const request = { method, body, headers: { 'content-type': 'application/json', host: 'chil.example.test', ...headers }, socket: { remoteAddress: address } };
  const result = {};
  const response = {
    setHeader(name, value) { result.headers = { ...result.headers, [name]: value }; },
    writeHead(status, values) { result.status = status; result.headers = { ...result.headers, ...values }; },
    end(payload) { result.body = JSON.parse(payload); },
  };
  await handler(request, response, environment, fetcher);
  return result;
}

test('review availability is honest when shared storage is not configured', async () => {
  assert.deepEqual((await call(reviews)).body, { canPublish: false, reviews: [] });
  assert.equal((await call(reviews, { method: 'POST', body: draft })).status, 503);
});

test('a saved review can be read by another visitor, with no stored contact details', async () => {
  const list = [];
  const visits = new Set();
  const fetcher = async (url, request) => {
    assert.equal(url, reviewEnvironment.UPSTASH_REDIS_REST_URL);
    assert.equal(request.headers.Authorization, 'Bearer test-only');
    const [command, ...args] = JSON.parse(request.body);
    if (command === 'LRANGE') return Response.json({ result: list });
    assert.equal(command, 'EVAL');
    const [script, keys, collection, visitor, review] = args;
    assert.match(script, /'LPUSH'/);
    assert.equal(keys, 2);
    assert.match(collection, /published$/);
    assert.ok(!visitor.includes('127.0.0.1'));
    if (visits.has(visitor)) return Response.json({ result: 0 });
    visits.add(visitor);
    list.unshift(review);
    return Response.json({ result: 1 });
  };
  const options = { environment: reviewEnvironment, fetcher };
  const published = await call(reviews, { ...options, method: 'POST', body: draft });
  assert.equal(published.status, 201);
  assert.equal(published.body.review.name, 'Anonymous');
  const otherVisitor = await call(reviews, { ...options, address: '127.0.0.2' });
  assert.deepEqual(otherVisitor.body.reviews, [published.body.review]);
  assert.equal(otherVisitor.headers['Cache-Control'], 'no-store');
  assert.equal((await call(reviews, { ...options, method: 'POST', body: draft })).status, 429);
  assert.equal((await call(reviews, { ...options, method: 'POST', body: { ...draft, consent: false } })).status, 400);
  assert.equal((await call(reviews, { ...options, method: 'POST', body: { ...draft, name: 'visitor@example.com' } })).status, 400);
  assert.equal((await call(reviews, { ...options, method: 'POST', body: draft, headers: { origin: 'https://example.net' } })).status, 403);
});

test('AI answers come from the server-side Responses API and do not store a response', async () => {
  const question = 'How much is Porch Estate?';
  const input = { method: 'POST', body: { message: question } };
  assert.equal((await call(chat, input)).status, 503);
  const result = await call(chat, { ...input, environment: { OPENAI_API_KEY: 'test-only' }, fetcher: async (url, request) => {
    assert.equal(url, 'https://api.openai.com/v1/responses');
    assert.equal(request.headers.Authorization, 'Bearer test-only');
    const payload = JSON.parse(request.body);
    assert.equal(payload.store, false);
    assert.equal(payload.input, question);
    assert.match(payload.instructions, /Porch Estate.+4,000,000/);
    return Response.json({ status: 'completed', output: [{ type: 'message', content: [{ type: 'output_text', text: 'The published asking price is ₦4,000,000 per plot.' }] }] });
  } });
  assert.equal(result.status, 200);
  assert.match(result.body.reply, /4,000,000/);
  assert.equal((await call(chat, { ...input, environment: { OPENAI_API_KEY: 'test-only' }, body: { message: 'My email is visitor@example.com' } })).status, 400);
});
