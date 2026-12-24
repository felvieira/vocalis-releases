import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
const sleep = ms => new Promise(r => setTimeout(r, ms));
let page;
for (let i = 0; i < 60 && !page; i++) { await sleep(2000); try { page = (await (await fetch('http://127.0.0.1:9222/json')).json()).find(t => t.type === 'page'); } catch {} }
if (!page) throw new Error('no webview');
await sleep(8000);
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => (ws.onopen = r));
let id = 0; const pending = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); pending.get(m.id)?.(m.result); };
const run = expression => new Promise(r => { pending.set(++id, r); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); });
await run(readFileSync('test/drive.js', 'utf8'));
const done = run('window.__vocalisAudioCheck()');
let finished = false; done.then(() => (finished = true));
while (!finished) {
  await sleep(2000);
  if ((await run('!!window.__vocalisRecording')).result.value) {
    await sleep(3000);
    spawn('powershell', ['-Command', `Add-Type -AssemblyName System.Speech; $s = New-Object System.Speech.Synthesis.SpeechSynthesizer; $s.Speak((Get-Content test/speech.txt -Raw)); $s.Speak((Get-Content test/speech.txt -Raw))`], { stdio: 'inherit' });
    break;
  }
}
console.log(JSON.stringify((await done).result.value, null, 2));
process.exit(0);
