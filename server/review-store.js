import { createHmac } from 'node:crypto';

const listKey = '{chil-reviews}:published';
const publish = `
  if not redis.call('SET', KEYS[2], '1', 'EX', 120, 'NX') then return 0 end
  redis.call('LPUSH', KEYS[1], ARGV[1])
  redis.call('LTRIM', KEYS[1], 0, 99)
  return 1
`;

export function reviewStore(environment, fetcher = fetch) {
  const url = environment.UPSTASH_REDIS_REST_URL || environment.KV_REST_API_URL;
  const token = environment.UPSTASH_REDIS_REST_TOKEN || environment.KV_REST_API_TOKEN;
  if (!url || !token) return null;

  async function run(command) {
    const response = await fetcher(url, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify(command), signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error('Review storage unavailable');
    const payload = await response.json();
    if (payload.error || !Object.hasOwn(payload, 'result')) throw new Error('Review storage unavailable');
    return payload.result;
  }

  return {
    list: async () => (await run(['LRANGE', listKey, 0, 99])).map(entry => JSON.parse(entry)),
    save: async (review, address) => {
      const digest = createHmac('sha256', token).update(address).digest('hex');
      return Number(await run(['EVAL', publish, 2, listKey, `{chil-reviews}:limit:${digest}`, JSON.stringify(review)])) === 1;
    },
  };
}
