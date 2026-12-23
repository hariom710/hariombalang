// Shared calculations and argument validation for scripts/profile-lifecycle.mjs.

const PROFILES = new Set(['desktop', 'mobile', 'all']);
const SCENARIOS = new Set(['steady', 'resize', 'navigation', 'recovery', 'mount', 'all']);

export function parseLifecycleArgs(argv) {
  const opts = {
    url: 'http://localhost:4199',
    profile: 'all',
    scenario: 'all',
    runs: 3,
    duration: 300000,
    output: 'docs/Reports/Phase_13D_Evidence/lifecycle-profile.json',
    headed: false,
    chromePath: null,
    gcCheckpoints: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      if (key in opts) {
        const val = argv[++i];
        if (val === undefined) throw new Error(`Missing value for ${a}`);
        if (key === 'runs' || key === 'duration') {
          const num = Number(val);
          if (!Number.isInteger(num) || num < 1) throw new Error(`${a} must be a positive integer`);
          opts[key] = num;
        } else if (key === 'headed' || key === 'gcCheckpoints') {
          opts[key] = val === 'true' || val === '1';
        } else {
          opts[key] = val;
        }
      } else {
        throw new Error(`Unknown option: ${a}`);
      }
    } else {
      throw new Error(`Unexpected argument: ${a}`);
    }
  }
  if (!PROFILES.has(opts.profile)) throw new Error(`Invalid --profile: ${opts.profile}`);
  if (!SCENARIOS.has(opts.scenario)) throw new Error(`Invalid --scenario: ${opts.scenario}`);
  try {
    const parsed = new URL(opts.url);
    if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('URL must be http(s)');
  } catch (e) {
    throw new Error(`Invalid --url: ${opts.url} (${e.message})`);
  }
  return opts;
}

export function linearSlope(samples) {
  if (!Array.isArray(samples) || samples.length < 2) return null;
  const valid = samples.filter((s) => Number.isFinite(s.time) && Number.isFinite(s.value));
  if (valid.length < 2) return null;
  const n = valid.length;
  const xMean = valid.reduce((sum, s) => sum + s.time, 0) / n;
  const yMean = valid.reduce((sum, s) => sum + s.value, 0) / n;
  let numerator = 0;
  let denominator = 0;
  for (const s of valid) {
    const dx = s.time - xMean;
    numerator += dx * (s.value - yMean);
    denominator += dx * dx;
  }
  return denominator > 0 ? numerator / denominator : null;
}

export function summarizeMemory(samples, { settleFraction = 0.5 } = {}) {
  if (!Array.isArray(samples) || samples.length === 0) return null;
  const valid = samples.filter((s) => Number.isFinite(s.time) && Number.isFinite(s.value));
  if (!valid.length) return null;
  const values = valid.map((s) => s.value).sort((a, b) => a - b);
  const median = values[Math.floor(values.length / 2)];
  const initial = valid[0].value;
  const final = valid.at(-1).value;
  const settleStart = Math.floor(valid.length * settleFraction);
  const postSettle = valid.slice(settleStart).map((s) => s.value);
  return {
    sampleCount: valid.length,
    initial,
    final,
    min: values[0],
    max: values.at(-1),
    median,
    postSettleMedian: postSettle.sort((a, b) => a - b)[Math.floor(postSettle.length / 2)],
    absoluteChange: final - initial,
    percentChange: initial !== 0 ? ((final - initial) / initial) * 100 : null,
    slopePerSecond: linearSlope(valid.map((s) => ({ time: s.time / 1000, value: s.value }))),
  };
}

export function validateSampleWindow(startMs, endMs) {
  return Number.isFinite(startMs) && Number.isFinite(endMs) && endMs > startMs;
}
