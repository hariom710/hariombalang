/**
 * Phase 19P focused heap retention investigation: matched post-GC checkpoints
 * (0, 5, 10, 20 cycles) comparing breakpoint-crossing vs no-remount control.
 * Raw snapshots are saved outside the repository.
 */
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const URL = process.env.HEAP_URL || 'http://localhost:4205/';
const SNAP_DIR = 'C:\\Users\\Hp\\AppData\\Local\\Temp\\opencode\\phase19p-heap';
const OUT = path.resolve(__dirname, '..', 'docs', 'Reports', 'phase19p-evidence', 'heap-retention-focused.json');
fs.mkdirSync(SNAP_DIR, { recursive: true });

const CHECKPOINTS = new Set([0, 5, 10, 20]);

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const results = {
    url: URL, generatedAt: new Date().toISOString(), gcMethod: 'CDP HeapProfiler.collectGarbage',
    metric: 'Runtime.getHeapUsage.usedSize (whole V8 JS heap, bytes)',
    snapshotDirOutsideRepo: SNAP_DIR, tracks: {},
  };
  try {
    for (const track of ['breakpoint_crossing', 'control_no_remount']) {
      const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await page.goto(URL, { waitUntil: 'load' });
      await page.waitForTimeout(1500);
      const checkpoints = [];

      const sample = async (label) => {
        await cdp.send('HeapProfiler.collectGarbage');
        await page.waitForTimeout(120);
        const heap = await cdp.send('Runtime.getHeapUsage');
        const dom = await cdp.send('Memory.getDOMCounters');
        const canvases = await page.locator('canvas').count();
        const row = {
          label, usedSize: heap.usedSize, totalSize: heap.totalSize,
          nodes: dom.nodes, documents: dom.documents, jsEventListeners: dom.jsEventListeners,
          canvases,
        };
        if (label === 0 || label === 20) {
          const chunks = [];
          const onChunk = ev => chunks.push(ev.chunk);
          cdp.on('HeapProfiler.addHeapSnapshotChunk', onChunk);
          await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false, captureNumericValue: false });
          cdp.off('HeapProfiler.addHeapSnapshotChunk', onChunk);
          const file = path.join(SNAP_DIR, `${track}_cycle${label}.heapsnapshot`);
          fs.writeFileSync(file, chunks.join(''), 'utf8');
          row.snapshotFile = file;
          row.snapshotBytes = fs.statSync(file).size;
        }
        checkpoints.push(row);
        console.log(`${track} cp${label}: used=${(heap.usedSize/1048576).toFixed(2)}MB nodes=${dom.nodes} listeners=${dom.jsEventListeners} canvases=${canvases}`);
      };

      await sample(0);
      for (let i = 1; i <= 20; i++) {
        if (track === 'breakpoint_crossing') {
          await page.setViewportSize({ width: 390, height: 844 });
          await page.waitForTimeout(80);
          await page.setViewportSize({ width: 1366, height: 768 });
          await page.waitForTimeout(80);
        } else {
          // Equivalent observation duration and activity without computer remounts:
          // same-side small resize inside desktop breakpoint.
          await page.setViewportSize({ width: 1360, height: 760 });
          await page.waitForTimeout(80);
          await page.setViewportSize({ width: 1366, height: 768 });
          await page.waitForTimeout(80);
        }
        if (CHECKPOINTS.has(i)) await sample(i);
      }
      results.tracks[track] = {
        checkpoints,
        deltaBytes: checkpoints[checkpoints.length - 1].usedSize - checkpoints[0].usedSize,
      };
      await ctx.close();
    }
    const a = results.tracks.breakpoint_crossing.deltaBytes;
    const b = results.tracks.control_no_remount.deltaBytes;
    results.classification = (a > 1048576 && a > b * 3) ? 'SUSPECTED_RETENTION' : 'STABLE_OBSERVED_WINDOW';
    results.conclusion = `Matched post-GC whole-heap delta: breakpoint-crossing ${a} B vs control ${b} B. Both measured with identical GC, duration and checkpoint schedule.`;
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, JSON.stringify(results, null, 2));
    console.log(results.classification, results.conclusion, 'Saved:', OUT);
  } finally { await browser.close(); }
}
main().catch(e => { console.error(e); process.exit(1); });
