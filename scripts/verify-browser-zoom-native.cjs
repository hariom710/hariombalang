/**
 * Genuine Chrome browser zoom verification via OS-level Ctrl+Plus / Ctrl+Minus
 * accelerators on an isolated Chrome profile, with CDP readback of actual zoom factor.
 * No personal browser profile is touched. No CSS zoom / transform / page scale used.
 */
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const URL = process.env.ZOOM_URL || 'http://localhost:4205/';
const PORT = 9229;
const PROFILE = 'C:\\Users\\Hp\\AppData\\Local\\Temp\\opencode\\zoom-native-profile';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT = path.resolve(__dirname, '..', 'docs', 'Reports', 'browser-zoom-verification.json');

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function cdpInfo() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find(t => t.type === 'page' && t.url.includes('localhost:4205'));
      if (page) return page;
    } catch (_) {}
    await sleep(250);
  }
  throw new Error('Chrome CDP page target not found');
}

function sendKeys(keys) {
  execFileSync('powershell.exe', ['-NoProfile', '-Command',
    `Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.SendKeys]::SendWait('${keys}')`
  ], { stdio: 'pipe' });
}

function focusChrome() {
  execFileSync('powershell.exe', ['-NoProfile', '-Command',
    `Add-Type @"
using System;
using System.Runtime.InteropServices;
public class W { [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h); }
"@
$p = Get-Process chrome -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
if ($p) { [W]::SetForegroundWindow($p.MainWindowHandle) | Out-Null; Write-Output $p.Id }`
  ], { stdio: 'pipe' }).toString().trim();
}

async function main() {
  if (fs.existsSync(PROFILE)) fs.rmSync(PROFILE, { recursive: true, force: true });
  const chrome = spawn(CHROME, [
    `--user-data-dir=${PROFILE}`, `--remote-debugging-port=${PORT}`,
    '--no-first-run', '--no-default-browser-check', '--window-size=1366,768',
    '--window-position=0,0', '--force-device-scale-factor=1', URL,
  ], { detached: true, stdio: 'ignore' });

  const results = {
    method: 'OS-level Chrome Ctrl+Plus/Ctrl+Minus accelerators on isolated profile; CDP readback of window.devicePixelRatio / visualViewport / layout',
    url: URL, profile: '1366x768 DPR1', levels: [],
  };

  try {
    const target = await cdpInfo();
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let id = 0;
    const pending = new Map();
    ws.onmessage = ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    };
    const evalJS = expr => new Promise(resolve => {
      const n = ++id;
      pending.set(n, msg => resolve(msg.result?.result?.value));
      ws.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params: { expression: expr, returnByValue: true } }));
    });

    await sleep(1500);
    const pid = focusChrome();
    console.log('Chrome PID:', pid);
    await sleep(400);

    const readState = async requested => {
      const state = await evalJS(`(() => {
        const de = document.documentElement;
        const h1 = document.querySelector('h1');
        const tw = h1?.parentElement?.querySelector('p.text-white-100 span');
        return {
          dpr: window.devicePixelRatio,
          zoom: (window.devicePixelRatio / 1).toFixed(4),
          innerWidth: window.innerWidth,
          clientWidth: de.clientWidth,
          scrollWidth: de.scrollWidth,
          horizontalOverflow: de.scrollWidth > de.clientWidth,
          visualViewportScale: window.visualViewport ? window.visualViewport.scale : null,
          heroHeadingVisible: !!h1 && h1.getBoundingClientRect().width > 0,
          typewriterText: tw ? tw.textContent.trim() : '',
          navExists: !!document.querySelector('nav'),
          techCanvasCount: document.querySelectorAll('#tech canvas').length,
          earthCanvasPresent: !!document.querySelector('#contact canvas'),
          cardCount: document.querySelectorAll('[class*="rounded-2xl"]').length,
        };
      })()`);
      return { requested, ...state };
    };

    // Chrome discrete zoom steps from 100%: Ctrl+Minus x2 => 90%, 80%; Ctrl+0 => 100%;
    // Ctrl+Plus x5 => 110%, 125%, 150%, 175%, 200%
    const sequence = [
      { target: 1.0, key: null },
      { target: 0.9, key: '^{SUBTRACT}' },
      { target: 0.8, key: '^{SUBTRACT}' },
      { target: 1.0, key: '^{0}' },
      { target: 1.1, key: '^{ADD}' },
      { target: 1.25, key: '^{ADD}' },
      { target: 1.5, key: '^{ADD}' },
      { target: 1.75, key: '^{ADD}' },
      { target: 2.0, key: '^{ADD}' },
    ];

    for (const step of sequence) {
      if (step.key) {
        focusChrome();
        await sleep(150);
        sendKeys(step.key);
        await sleep(500);
      }
      const row = await readState(step.target);
      results.levels.push(row);
      console.log(`Target ${Math.round(step.target * 100)}%: actual DPR=${Number(row.dpr).toFixed(4)} innerWidth=${row.innerWidth} overflow=${row.horizontalOverflow} hero=${row.heroHeadingVisible} nav=${row.navExists} techCanvases=${row.techCanvasCount}`);
    }

    ws.close();
    fs.writeFileSync(OUT, JSON.stringify(results, null, 2));
    console.log('Saved:', OUT);
  } finally {
    try { process.kill(chrome.pid); } catch (_) {}
  }
}

main().catch(e => { console.error(e); process.exit(1); });
