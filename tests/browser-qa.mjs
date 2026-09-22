// Local-only browser acceptance checks. No app dependencies and no live writes.
// Start an isolated Chrome with --remote-debugging-port=9335, then run:
// node tests/browser-qa.mjs http://localhost:3100
// Production build for this check uses Cloudflare's PUBLIC test site key.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

const base = new URL(process.argv[2] || 'http://localhost:3100');
assert.ok(['localhost', '127.0.0.1'].includes(base.hostname), 'QA must only target localhost');
const out = 'tmp/milestone2-qa';
await mkdir(out, { recursive: true });
const targets = await (await fetch('http://localhost:9335/json/list')).json();
const target = targets.find(t => t.type === 'page');
assert.ok(target, 'Isolated Chrome must be running');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.addEventListener('open', resolve, { once: true }); ws.addEventListener('error', reject, { once: true }); });
let sequence = 0;
const pending = new Map();
const events = new Map();
ws.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (message.id) {
    const task = pending.get(message.id);
    if (!task) return;
    pending.delete(message.id);
    clearTimeout(task.timer);
    message.error ? task.reject(new Error(JSON.stringify(message.error))) : task.resolve(message.result);
  } else for (const handler of events.get(message.method) || []) handler(message.params);
});
function cdp(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 45000);
    pending.set(id, { resolve, reject, timer });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
function on(event, handler) { events.set(event, [...(events.get(event) || []), handler]); }
async function evaluate(expression) {
  const result = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function until(expression, timeout = 20000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) { try { if (await evaluate(expression)) return; } catch {} await sleep(150); }
  throw new Error(`Timed out: ${expression}`);
}
async function navigate(path) {
  await cdp('Page.navigate', { url: new URL(path, base).href });
  await until(`location.href === ${JSON.stringify(new URL(path, base).href)} && document.readyState === 'complete' && !!document.querySelector('main')`, 45000);
  await evaluate('document.fonts.ready.then(() => true)');
  await sleep(350);
}
async function click(selector) { await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`); await sleep(150); }
async function fill(selector, value) {
  await evaluate(`document.querySelector(${JSON.stringify(selector)}).focus()`);
  await cdp('Input.insertText', { text: value });
}
async function key(key, code, virtualKey) {
  await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: virtualKey });
  await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: virtualKey });
}
async function screenshot(name) {
  const size = await cdp('Page.getLayoutMetrics');
  const shot = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: size.cssContentSize.width, height: size.cssContentSize.height, scale: 1 } });
  await writeFile(`${out}/${name}.png`, Buffer.from(shot.data, 'base64'));
}
const report = { timestamp: new Date().toISOString(), base: base.href, pages: [], links: [], forms: [], interactions: [], runtimeErrors: [] };
on('Runtime.exceptionThrown', ({ exceptionDetails }) => report.runtimeErrors.push(exceptionDetails.exception?.description || exceptionDetails.text));
await cdp('Page.enable');
await cdp('Runtime.enable');
await cdp('Network.enable');
await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `window.__qaCLS=0;new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__qaCLS+=e.value}).observe({type:'layout-shift',buffered:true});` });
let axe;
try {
  const response = await fetch('https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.3/axe.min.js');
  assert.ok(response.ok);
  axe = await response.text();
} catch (error) { report.axeUnavailable = String(error); }
const pages = ['/', '/how-it-works', '/about', '/apply', '/apply/start?path=founder', '/apply/start?path=builder', '/apply/start?path=community', '/contact', '/privacy', '/terms'];
const links = new Set();
try {
  for (const [label, width, height] of [['desktop', 1440, 1000], ['tablet', 768, 1024], ['mobile', 390, 844], ['small-mobile', 320, 740]]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    for (const path of pages) {
      await navigate(path);
      await evaluate(`(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,100))}scrollTo(0,0);await new Promise(r=>setTimeout(r,300));return true})()`);
      const metrics = await evaluate(`({url:location.href,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:document.querySelector('h1')?.innerText,cls:window.__qaCLS,brokenImages:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.getAttribute('src')),links:[...document.querySelectorAll('a[href]')].map(a=>a.href),overflow:[...document.querySelectorAll('main *')].filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&s.position!=='absolute'&&s.position!=='fixed'&&(r.right>innerWidth+1||r.left < -1)}).slice(0,8).map(e=>e.className)})`);
      metrics.links.forEach(href => links.add(href));
      delete metrics.links;
      let violations = [];
      if (axe && ['desktop', 'mobile'].includes(label)) {
        await evaluate(axe);
        const audit = await evaluate(`axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}}).then(r=>({violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:r.incomplete.map(v=>v.id)}))`);
        violations = audit.violations;
        metrics.manualReview = audit.incomplete;
      }
      report.pages.push({ label, path, ...metrics, violations });
      if (['desktop', 'mobile'].includes(label) && ['/', '/how-it-works', '/apply', '/apply/start?path=founder', '/contact'].includes(path)) await screenshot(`${label}-${path === '/' ? 'home' : path.replaceAll('/', '-').replaceAll('?', '-').replaceAll('=', '-')}`);
      console.log(`${label} ${path}: overflow=${metrics.scrollWidth > width}, axe=${violations.length}, CLS=${metrics.cls}`);
      await writeFile(`${out}/results.json`, JSON.stringify(report, null, 2));
    }
  }
  for (const href of links) {
    const url = new URL(href);
    if (url.origin !== base.origin) continue;
    const response = await fetch(url);
    report.links.push({ url: url.pathname + url.search + url.hash, status: response.status });
  }
  // Keyboard, mobile navigation and the portfolio tab control.
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false });
  await navigate('/');
  await key('Tab', 'Tab', 9);
  report.interactions.push({ name: 'First Tab reaches visible skip link', pass: await evaluate(`document.activeElement.classList.contains('skip-link') && document.activeElement.getBoundingClientRect().top >= 0`) });
  await click('.menu-button');
  report.interactions.push({ name: 'Mobile menu opens and focuses first link', pass: await evaluate(`document.querySelector('.menu-button').getAttribute('aria-expanded')==='true'&&document.activeElement.closest('#primary-nav')!==null`) });
  await key('Escape', 'Escape', 27);
  report.interactions.push({ name: 'Escape closes menu and restores focus', pass: await evaluate(`document.querySelector('.menu-button').getAttribute('aria-expanded')==='false'&&document.activeElement.matches('.menu-button')`) });
  await evaluate(`document.querySelector('#rws-tab-fintech-risk').focus()`);
  await key('ArrowRight', 'ArrowRight', 39);
  report.interactions.push({ name: 'Portfolio arrow key changes tab and focus', pass: await evaluate(`document.activeElement.id==='rws-tab-services-operations'&&document.activeElement.getAttribute('aria-selected')==='true'&&document.querySelector('#rws-panel').innerText.includes('home-services')`) });
  report.interactions.push({ name: 'Keyboard focus is visible', pass: await evaluate(`getComputedStyle(document.activeElement).outlineStyle!=='none' && parseFloat(getComputedStyle(document.activeElement).outlineWidth)>0`) });
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await navigate('/');
  report.interactions.push({ name: 'Reduced motion retains complete narrative', pass: await evaluate(`matchMedia('(prefers-reduced-motion: reduce)').matches && document.querySelectorAll('.studio-stages li').length===3 && [...document.querySelectorAll('main h2')].every(e=>getComputedStyle(e).opacity==='1') && document.getAnimations().filter(a=>a.playState==='running').length===0`) });
  await screenshot('mobile-reduced-motion');
  await cdp('Emulation.setEmulatedMedia', { features: [] });

  // Exercise browser UI with intercepted local responses. Provider integration
  // is covered by the Node route suite, not claimed as live acceptance here.
  let submissions = [];
  let rejectNext = false;
  on('Fetch.requestPaused', async ({ requestId, request }) => {
    try {
      if (request.method !== 'POST') { await cdp('Fetch.continueRequest', { requestId }); return; }
      submissions.push({ url: request.url, body: request.postData || '', headers: request.headers });
      const isContact = request.url.endsWith('/contact');
      const match = request.postData?.match(/name="path"\r\n\r\n([^\r]+)/);
      const path = isContact ? 'contact' : match?.[1] || 'founder';
      const reference = ({ founder: 'ILF', builder: 'ILB', community: 'ILC', contact: 'ILQ' })[path] + '-QA0001';
      const failed = rejectNext;
      rejectNext = false;
      await cdp('Fetch.fulfillRequest', { requestId, responseCode: failed ? 503 : 201, responseHeaders: [{ name: 'Content-Type', value: 'application/json' }], body: Buffer.from(JSON.stringify(failed ? { ok: false, message: 'Test service unavailable. Please try again.' } : { ok: true, stored: true, pathway: path, reference, message: 'Your submission has been received.', notificationPending: false, acknowledgementPending: false })).toString('base64') });
    } catch (error) { report.runtimeErrors.push(String(error)); }
  });
  await cdp('Fetch.enable', { patterns: [{ urlPattern: `${base.origin}/api/applications`, requestStage: 'Request' }, { urlPattern: `${base.origin}/api/contact`, requestStage: 'Request' }] });
  // Observe actual public-test-key Turnstile mounting and reuse after Next Link
  // navigation. No CAPTCHA bypass is installed in application code.
  await navigate('/apply');
  await click('a[href="/apply/start?path=founder"]');
  await until(`location.search==='?path=founder' && !!document.querySelector('.intake-security')`);
  for (const path of ['founder', 'builder', 'community', 'contact']) {
    if (path !== 'founder') {
      const href = path === 'contact' ? '/contact' : `/apply/start?path=${path}`;
      await click(`footer a[href="${href}"]`);
      await until(`location.href===${JSON.stringify(new URL(href, base).href)} && !!document.querySelector('.intake-security')`);
    }
    await sleep(1200);
    const widget = await evaluate(`({containers:document.querySelectorAll('.intake-security').length,api:typeof window.turnstile?.render==='function',widgets:document.querySelectorAll('.intake-security iframe').length,inputs:document.querySelectorAll('input[name="cf-turnstile-response"]').length,token:!!document.querySelector('input[name="cf-turnstile-response"]')?.value})`);
    const blankOptional = await evaluate(`[...document.querySelectorAll('label')].filter(l=>/optional/i.test(l.textContent)).map(l=>({label:l.textContent,required:document.getElementById(l.htmlFor)?.required||false,value:document.getElementById(l.htmlFor)?.value||''}))`);
    await fill('#fullName', 'Local QA Applicant');
    await fill('#email', 'qa@example.com');
    if (path === 'founder') await fill('#description', 'A local test venture with a clear customer problem and a practical product to build.');
    if (path === 'community') { await fill('#communityName', 'Local QA Network'); await fill('#communityDescription', 'We contribute domain expertise and useful connections to help companies build.'); }
    if (path === 'contact') await fill('#message', 'A local test enquiry about participating in venture building.');
    await click('input[type="checkbox"]');
    try { await until(`!!document.querySelector('input[name="cf-turnstile-response"]')?.value`, 18000); } catch {}
    if (path === 'founder') {
      rejectNext = true;
      await click('button[type="submit"]');
      await sleep(700);
      report.interactions.push({ name: 'Failed submission retains founder input', pass: await evaluate(`document.querySelector('#fullName')?.value==='Local QA Applicant' && document.body.innerText.includes('Test service unavailable')`) });
      try { await until(`!!document.querySelector('input[name="cf-turnstile-response"]')?.value`, 18000); } catch {}
    }
    const before = submissions.length;
    await click('button[type="submit"]');
    await sleep(700);
    const result = await evaluate(`({text:document.querySelector('main').innerText,focused:document.activeElement?.className})`);
    report.forms.push({ path, widget, optional: blankOptional, submitted: submissions.length > before, referenceVisible: result.text.includes('-QA0001'), focus: result.focused, securityError: result.text.includes('complete the security check'), usedMockResponse: true });
    console.log(`form ${path}: submitted=${submissions.length > before}, reference=${result.text.includes('-QA0001')}`);
  }
  report.submissionCount = submissions.length;
  report.submissionHeadersValid = submissions.every(s => Object.keys(s.headers).some(k => k.toLowerCase() === 'idempotency-key'));
  await cdp('Fetch.disable');
} catch (error) {
  report.error = error.stack;
  console.error(error);
} finally {
  await writeFile(`${out}/results.json`, JSON.stringify(report, null, 2));
  ws.close();
}
const failures = report.pages.filter(p => p.scrollWidth > p.width || p.brokenImages.length || p.violations.length);
console.log(JSON.stringify({ pages: report.pages.length, pageFailures: failures.length, badLinks: report.links.filter(l=>l.status!==200), interactions: report.interactions, forms: report.forms, error: report.error }, null, 2));
if (report.error || failures.length || report.links.some(l=>l.status!==200) || report.interactions.some(i=>!i.pass) || report.forms.some(f=>!f.referenceVisible)) process.exitCode = 1;
