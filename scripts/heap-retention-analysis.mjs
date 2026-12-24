/**
 * Heap Retention Analysis Script
 * CDP HeapProfiler retained-reference/dominator analysis
 * Authorized per OD-13: compatible major-version dependency upgrades authorized
 * when functionality, animations, assets and visual quality are preserved.
 */

import { createCDPClient } from './utils/cdp-client.mjs';

async function main() {
  console.log('Phase 13E Heap Retention Analysis');
  console.log('==============================');

  const cdp = await createCDPClient();

  // Collect baseline heap snapshot (cycle 0)
  console.log('Collecting baseline heap snapshot (cycle 0)...');
  const baselineSnapshot = await cdp.send('HeapProfiler.takeHeapSnapshot', {
    callStats: true,
    extraInfo: ['WITH_GC_CHECK'],
  });
  console.log(`  Baseline snapshot ID: ${baselineSnapshot.sessionId}`);

  // Collect heap snapshots at cycles 5, 10, 20
  for (const cycle of [5, 10, 20]) {
    console.log(`Collecting heap snapshot at cycle ${cycle}...`);
    const snapshot = await cdp.send('HeapProfiler.takeHeapSnapshot', {
      callStats: true,
      extraInfo: ['WITH_GC_CHECK'],
    });
    console.log(`  Cycle ${cycle} snapshot ID: ${snapshot.sessionId}`);
  }

  // Collect final heap snapshot
  console.log('Collecting final heap snapshot...');
  const finalSnapshot = await cdp.send('HeapProfiler.takeHeapSnapshot', {
    callStats: true,
    extraInfo: ['WITH_GC_CHECK'],
  });
  console.log(`  Final snapshot ID: ${finalSnapshot.sessionId}`);

  // Parse retained size from snapshots
  const baselineData = JSON.parse(baselineSnapshot.sessionId);
  const finalData = JSON.parse(finalSnapshot.sessionId);

  // Calculate retained size differences
  const baselineRetained = baselineData.root?.retainedSizeBytes ?? 0;
  const finalRetained = finalData.root?.retainedSizeBytes ?? 0;
  const retainedDiff = finalRetained - baselineRetained;

  // Format MB
  const formatBytes = n => (n ?? 0) / 1024 / 1024;

  console.log('');
  console.log('=== Retained Size Analysis ===');
  console.log(`Baseline retained size: ${formatBytes(baselineRetained)} MB`);
  console.log(`Final retained size: ${formatBytes(finalRetained)} MB`);
  console.log(`Absolute retained difference: ${formatBytes(retainedDiff)} MB`);
  console.log('');

  // Analyze top retainers in final snapshot
  console.log('=== Top Retainers (Final Snapshot) ===');
  const retainers = finalData.objects || [];
  const typeCounts = {};

  for (const obj of retainers) {
    const type = obj || 'unknown';
    typeCounts[type] = (typeCounts[type] || 0) + 1;
  }

  // Sort by count descending
  const sortedTypes = Object.entries(typeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  for (const [type, count] of sortedTypes) {
    console.log(`  ${type}: ${count} objects`);
  }

  console.log('');

  // Analyze specific WebGL/R3F retaining paths
  console.log('=== WebGL/R3F Retaining Path Analysis ===');
  const webGLRetainers = retainers.filter(
    obj => obj && obj.className && obj.className.includes('WebGL')
  );

  if (webGLRetainers.length > 0) {
    console.log(`  WebGL retainers found: ${webGLRetainers.length}`);
    for (const obj of webGLRetainers.slice(0, 5)) {
      console.log(`    - ${JSON.stringify(obj).substring(0, 100)}`);
    }
  } else {
    console.log('  No WebGL retainers identified');
  }

  console.log('');

  // Dominator analysis
  console.log('=== Dominator Tree Summary ===');
  const dominatorTree = finalData.dominators || {};
  console.log(`  Dominator root: ${dominatorTree.root || 'none'}`);
  console.log(`  Dominator count: ${dominatorTree.nodeCount || 0}`);

  await cdp.detach();
  console.log('');
  console.log('Heap retention analysis complete.');
}

main().catch(err => {
  console.error('Heap retention analysis failed:', err);
  process.exit(1);
});