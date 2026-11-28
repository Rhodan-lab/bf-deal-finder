// A small Chrome DevTools client for this entry's local, dependency-free checks.
import { spawn } from 'node:child_process';
import { mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const root = fileURLToPath(new URL('../', import.meta.url));
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function outputReady(child, stream, pattern) {
  return new Promise((resolve, reject) => {
    let output = '';
    const timer = setTimeout(() => reject(new Error(`Process did not become ready: ${output.slice(-1000)}`)), 15000);
    child.once('error', (error) => { clearTimeout(timer); reject(error); });
    child.once('exit', (code) => { clearTimeout(timer); reject(new Error(`Process exited early (${code}): ${output}`)); });
    stream.on('data', (chunk) => {
      output += chunk;
      const match = output.match(pattern);
      if (match) { clearTimeout(timer); resolve(match); }
    });
  });
}

export async function openBrowser() {
  const port = 10000 + process.pid % 20000;
  const origin = `http://127.0.0.1:${port}`;
  const profile = join(root, '.qa', `chrome-${process.pid}`);
  await mkdir(profile, { recursive: true });
  const server = spawn(process.execPath, ['serve.ts', '--port', String(port)], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
  let chrome;
  let socket;
  const close = async () => {
    socket?.close();
    for (const child of [chrome, server]) {
      if (child && child.exitCode === null) {
        const done = new Promise((resolve) => child.once('exit', resolve));
        child.kill('SIGTERM');
        await Promise.race([done, delay(1500)]);
        if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
      }
    }
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  };
  try {
    await outputReady(server, server.stdout, /app\/ is on/);
    chrome = spawn(process.env.CHROME_BIN || 'google-chrome', [
      '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
      '--disable-background-networking', '--disable-extensions', '--disable-sync',
      '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
      '--force-device-scale-factor=1', '--remote-debugging-port=0',
      `--user-data-dir=${profile}`, 'about:blank',
    ], { cwd: root, stdio: ['ignore', 'ignore', 'pipe'] });
    const [, browserUrl] = await outputReady(chrome, chrome.stderr, /DevTools listening on (ws:\/\/[^\s]+)/);
    const debugPort = new URL(browserUrl).port;
    const targets = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((r) => r.json());
    const page = targets.find((target) => target.type === 'page');
    if (!page) throw new Error('Chrome did not create a page target.');
    socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
    let sequence = 0;
    const pending = new Map();
    const events = new Map();
    const errors = [];
    const requests = [];
    const failures = [];
    socket.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const waiting = pending.get(message.id);
        if (waiting) {
          clearTimeout(waiting.timer);
          pending.delete(message.id);
          message.error ? waiting.reject(new Error(JSON.stringify(message.error))) : waiting.resolve(message.result);
        }
        return;
      }
      const { method, params } = message;
      for (const callback of events.get(method) || []) callback(params);
      if (method === 'Runtime.exceptionThrown') errors.push(params.exceptionDetails.exception?.description || params.exceptionDetails.text);
      if (method === 'Runtime.consoleAPICalled' && params.type === 'error') errors.push(params.args.map((a) => a.value || a.description).join(' '));
      if (method === 'Log.entryAdded' && params.entry.level === 'error') errors.push(params.entry.text);
      if (method === 'Network.requestWillBeSent') requests.push(params.request.url);
      if (method === 'Network.loadingFailed' && !params.canceled) failures.push(params.errorText);
      if (method === 'Network.responseReceived' && params.response.status >= 400) failures.push(`${params.response.status} ${params.response.url}`);
    });
    function send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = ++sequence;
        const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Chrome timed out: ${method}`)); }, 15000);
        pending.set(id, { resolve, reject, timer });
        socket.send(JSON.stringify({ id, method, params }));
      });
    }
    async function evaluate(expression) {
      const response = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text);
      return response.result.value;
    }
    async function navigate(url) {
      const loaded = new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error(`Page did not load: ${url}`)), 15000);
        const callback = () => { clearTimeout(timer); events.set('Page.loadEventFired', []); resolve(); };
        events.set('Page.loadEventFired', [callback]);
      });
      await send('Page.navigate', { url });
      await loaded;
    }
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Log.enable');
    await send('Network.enable');
    return {
      origin, errors, requests, failures, send, evaluate, close,
      async goto(path, width = 1280, height = 950) {
        await send('Emulation.setDeviceMetricsOverride', { width, height, screenWidth: width, screenHeight: height, deviceScaleFactor: 1, mobile: width <= 560 });
        await send('Emulation.setTouchEmulationEnabled', { enabled: width <= 560 });
        await navigate('about:blank');
        await navigate(origin + '/' + path);
        await evaluate('document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))');
        if (!await evaluate('window.__shotReady === true')) throw new Error(`App did not render ${path}`);
      },
      async screenshot() {
        const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 84, fromSurface: true, captureBeyondViewport: false });
        return Buffer.from(data, 'base64');
      },
    };
  } catch (error) {
    await close();
    throw error;
  }
}
