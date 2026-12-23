/**
 * Shared, side-effect-free performance math for the Phase 13B profiler.
 * Pure functions only, so the same implementation can be unit-tested.
 */

/** Remove duplicate Long Tasks entries delivered more than once by observers. */
export function dedupeLongTasks(entries) {
  const seen = new Set();
  const out = [];
  for (const entry of entries || []) {
    if (!entry || !Number.isFinite(entry.startTime) || !Number.isFinite(entry.duration)) continue;
    const key = `${entry.startTime}|${entry.duration}|${entry.name || ''}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(entry);
  }
  return out;
}

/**
 * Scenario-scoped Long Tasks API accounting.
 * Uses the same performance time origin as the browser entries.
 */
export function summarizeLongTasks(entries, start, end) {
  const clean = dedupeLongTasks(entries);
  const overlapping = clean.filter(
    (entry) => entry.startTime < end && entry.startTime + entry.duration > start
  );
  const durations = overlapping.map((entry) =>
    Math.max(0, Math.min(end, entry.startTime + entry.duration) - Math.max(start, entry.startTime))
  );
  const fullDurations = overlapping.map((entry) => entry.duration);
  return {
    supported: true,
    scenarioStartMs: start,
    scenarioEndMs: end,
    observationWindowMs: end - start,
    count: overlapping.length,
    totalOverlapMs: durations.reduce((sum, value) => sum + value, 0),
    longestOverlapMs: Math.max(0, ...durations),
    longestFullTaskMs: Math.max(0, ...fullDurations),
    totalFullTaskDurationMs: fullDurations.reduce((sum, value) => sum + value, 0),
    crossingStartCount: overlapping.filter((e) => e.startTime < start).length,
    crossingEndCount: overlapping.filter((e) => e.startTime + e.duration > end).length,
    rawEntries: overlapping.map((e) => ({
      startTime: e.startTime,
      duration: e.duration,
      name: e.name || '',
    })),
  };
}

/** Unsupported Long Tasks API: explicit null accounting, never zero. */
export function unsupportedLongTasks(start, end) {
  return {
    supported: false,
    scenarioStartMs: start,
    scenarioEndMs: end,
    observationWindowMs: end - start,
    count: null,
    totalOverlapMs: null,
    longestOverlapMs: null,
    longestFullTaskMs: null,
    totalFullTaskDurationMs: null,
    crossingStartCount: null,
    crossingEndCount: null,
    rawEntries: [],
  };
}

/** rAF interval statistics, including the 17 ms diagnostic threshold. */
export function summarizeFrameIntervals(intervals) {
  if (!Array.isArray(intervals) || intervals.length === 0) {
    return {
      sampleCount: 0,
      medianMs: null,
      meanMs: null,
      p95Ms: null,
      p99Ms: null,
      maxMs: null,
      minMs: null,
      over16_67: 0,
      over17: 0,
      over33_3: 0,
      over50: 0,
      pctOver16_67: null,
      pctOver17: null,
      pctOver33_3: null,
      pctOver50: null,
      approxCallbackHz: null,
      estimatedRefreshIntervalMs: null,
    };
  }
  const values = intervals.filter((x) => Number.isFinite(x) && x > 0);
  if (!values.length) {
    return summarizeFrameIntervals([]);
  }
  const s = [...values].sort((a, b) => a - b);
  const sum = s.reduce((a, b) => a + b, 0);
  const pick = (p) => s[Math.min(s.length - 1, Math.floor((s.length - 1) * p))];
  const n = s.length;
  const over = (t) => s.filter((x) => x > t).length;
  const pct = (c) => (100 * c) / n;
  return {
    sampleCount: n,
    medianMs: pick(0.5),
    meanMs: sum / n,
    p95Ms: pick(0.95),
    p99Ms: pick(0.99),
    maxMs: s[n - 1],
    minMs: s[0],
    over16_67: over(16.67),
    over17: over(17),
    over33_3: over(33.3),
    over50: over(50),
    pctOver16_67: pct(over(16.67)),
    pctOver17: pct(over(17)),
    pctOver33_3: pct(over(33.3)),
    pctOver50: pct(over(50)),
    approxCallbackHz: sum > 0 ? n / (sum / 1000) : null,
    estimatedRefreshIntervalMs: null,
  };
}

/**
 * Estimate display refresh interval from a short calibration sample of
 * consecutive rAF intervals. Returns null when evidence is insufficient.
 */
export function estimateRefreshInterval(calibrationIntervals) {
  const stats = summarizeFrameIntervals(calibrationIntervals);
  if (stats.sampleCount < 8 || stats.medianMs === null) return null;
  // A stable calibration has a narrow middle band; otherwise report unknown.
  if (Math.abs(stats.p95Ms - stats.medianMs) > 2.5) return null;
  return stats.medianMs;
}
