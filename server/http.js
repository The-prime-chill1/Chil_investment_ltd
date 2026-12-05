export function json(response, status, data) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(data));
}

export function allowWrite(request) {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers['content-type'] ?? '')) return false;
  if (request.headers['sec-fetch-site'] === 'cross-site') return false;
  try { return !request.headers.origin || new URL(request.headers.origin).host === request.headers.host; }
  catch { return false; }
}

export async function readBody(request) {
  const limit = 8192;
  if (Number(request.headers['content-length']) > limit) throw new Error('Body too large');
  if (request.body) return typeof request.body === 'string' ? JSON.parse(request.body) : request.body;
  let size = 0;
  const chunks = [];
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > limit) throw new Error('Body too large');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export const clientAddress = (request) => request.headers['x-vercel-forwarded-for']?.split(',')[0].trim() || request.socket?.remoteAddress || 'unknown';
