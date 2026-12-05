import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';

const chrome = process.env.CHROME_PATH ?? (process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'google-chrome');
const base = process.env.VITE_DEV_URL ?? 'http://127.0.0.1:5173';

export async function withBrowser(run, { webgl = true } = {}) {
  const profile = await mkdtemp(join(tmpdir(), 'chil-chrome-'));
  const browser = spawn(chrome, ['--headless', '--disable-background-timer-throttling', '--no-first-run',
    `--user-data-dir=${profile}`, '--remote-debugging-port=0', ...(webgl ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--disable-webgl'])],
  { stdio: 'ignore', windowsHide: true });
  const socketErrors = [];
  browser.on('error', error => socketErrors.push(error));
  let socket;
  try {
    let port;
    for (let attempt = 0; attempt < 100 && !port; attempt++) {
      if (socketErrors.length) throw socketErrors[0];
      port = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '')).split('\n')[0];
      if (!port) await wait(100);
    }
    if (!port) throw new Error('Chrome did not open a debugging port.');
    const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then(response => response.json());
    socket = new WebSocket(targets.find(target => target.type === 'page').webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
    const pending = new Map();
    const events = [];
    let nextId = 0;
    socket.addEventListener('message', ({ data }) => {
      const packet = JSON.parse(data);
      if (!packet.id) { events.push(packet); return; }
      const job = pending.get(packet.id);
      if (!job) return;
      pending.delete(packet.id);
      if (packet.error) job.reject(new Error(packet.error.message));
      else job.resolve(packet.result);
    });
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async (expression) => {
      const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
      return result.result.value;
    };
    await send('Page.enable');
    await send('Runtime.enable');
    return await run({ send, evaluate, events, base });
  } finally {
    socket?.close();
    browser.kill();
  }
}

if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {
  await mkdir('public/visuals', { recursive: true });
  await withBrowser(async ({ send, evaluate, events, base: url }) => {
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    const frames = process.argv.slice(2);
    for (const frame of frames.length ? frames : ['opening', 'land', 'estate', 'exterior', 'interior', 'living', 'bedroom', 'bath', 'outlook']) {
      if (!/^[a-z]+$/.test(frame)) throw new Error('Render names must contain only letters.');
      await send('Page.navigate', { url: `${url}/visuals.html?frame=${frame}` });
      let mounted = false;
      for (let attempt = 0; attempt < 70 && !mounted; attempt++) {
        await wait(180);
        mounted = await evaluate('Boolean(document.querySelector("canvas")?.width === 1280)').catch(() => false);
      }
      if (!mounted) throw new Error(`The ${frame} scene did not mount: ${JSON.stringify(events.filter(event => event.method === 'Runtime.exceptionThrown').slice(-2))}`);
      await wait(1600);
      const { data } = await send('Page.captureScreenshot', { format: 'webp', quality: 86, fromSurface: true });
      await writeFile(`public/visuals/${frame}.webp`, Buffer.from(data, 'base64'));
      console.log(`Rendered ${frame}.webp (${Math.round(data.length * 0.75 / 1024)} KiB)`);
    }
  });
}
