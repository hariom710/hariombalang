import { describe, it, expect } from 'vitest';
import {
  parseLifecycleArgs,
  linearSlope,
  summarizeMemory,
  validateSampleWindow,
} from '../../scripts/lib/lifecycle-math.mjs';

describe('lifecycle profiling calculations', () => {
  it('parses and defaults valid CLI arguments', () => {
    const opts = parseLifecycleArgs(['--profile', 'mobile', '--scenario', 'steady', '--runs', '2', '--duration', '60000']);
    expect(opts.profile).toBe('mobile');
    expect(opts.scenario).toBe('steady');
    expect(opts.runs).toBe(2);
    expect(opts.duration).toBe(60000);
    expect(opts.url).toBe('http://localhost:4199');
  });

  it('rejects unknown options, invalid profiles and non-positive numbers', () => {
    expect(() => parseLifecycleArgs(['--nope', '1'])).toThrow(/Unknown option/);
    expect(() => parseLifecycleArgs(['--profile', 'tablet'])).toThrow(/Invalid --profile/);
    expect(() => parseLifecycleArgs(['--scenario', 'unknown'])).toThrow(/Invalid --scenario/);
    expect(() => parseLifecycleArgs(['--runs', '0'])).toThrow(/positive integer/);
    expect(() => parseLifecycleArgs(['--url', 'file:///etc/passwd'])).toThrow(/Invalid --url/);
  });

  it('computes a descriptive linear slope and returns null with insufficient samples', () => {
    expect(linearSlope([{ time: 0, value: 10 }, { time: 1000, value: 20 }, { time: 2000, value: 30 }])).toBeCloseTo(0.01, 8);
    expect(linearSlope([])).toBeNull();
    expect(linearSlope([{ time: 0, value: 10 }])).toBeNull();
    expect(linearSlope([{ time: 0, value: 10 }, { time: NaN, value: 20 }])).toBeNull();
  });

  it('summarizes memory distribution and change', () => {
    const s = summarizeMemory([
      { time: 0, value: 100 }, { time: 15000, value: 120 },
      { time: 30000, value: 110 }, { time: 45000, value: 130 },
    ]);
    expect(s.initial).toBe(100);
    expect(s.final).toBe(130);
    expect(s.min).toBe(100);
    expect(s.max).toBe(130);
    expect(s.median).toBe(120);
    expect(s.absoluteChange).toBe(30);
    expect(s.percentChange).toBeCloseTo(30, 8);
    expect(s.slopePerSecond).not.toBeNull();
    expect(summarizeMemory([])).toBeNull();
  });

  it('validates observation window boundaries', () => {
    expect(validateSampleWindow(100, 200)).toBe(true);
    expect(validateSampleWindow(200, 100)).toBe(false);
    expect(validateSampleWindow(NaN, 100)).toBe(false);
  });
});
