import { describe, it, expect } from 'vitest'
import {
  summarizeLongTasks,
  unsupportedLongTasks,
  dedupeLongTasks,
  summarizeFrameIntervals,
  estimateRefreshInterval,
} from '../../scripts/lib/perf-math.mjs'

describe('summarizeLongTasks — scenario-specific accounting', () => {
  it('1. reports no long tasks when there are none', () => {
    const r = summarizeLongTasks([], 1000, 16000)
    expect(r.supported).toBe(true)
    expect(r.count).toBe(0)
    expect(r.totalOverlapMs).toBe(0)
    expect(r.longestOverlapMs).toBe(0)
    expect(r.rawEntries).toEqual([])
  })

  it('2. accounts for a task entirely inside the scenario', () => {
    const r = summarizeLongTasks([{ startTime: 2000, duration: 100, name: 'task' }], 1000, 16000)
    expect(r.count).toBe(1)
    expect(r.totalOverlapMs).toBe(100)
    expect(r.longestOverlapMs).toBe(100)
    expect(r.crossingStartCount).toBe(0)
    expect(r.crossingEndCount).toBe(0)
  })

  it('3. clips a task crossing the start boundary', () => {
    const r = summarizeLongTasks([{ startTime: 900, duration: 200, name: 'task' }], 1000, 16000)
    expect(r.count).toBe(1)
    expect(r.totalOverlapMs).toBe(100)
    expect(r.longestOverlapMs).toBe(100)
    expect(r.crossingStartCount).toBe(1)
    expect(r.totalFullTaskDurationMs).toBe(200)
  })

  it('4. clips a task crossing the end boundary', () => {
    const r = summarizeLongTasks([{ startTime: 15950, duration: 200, name: 'task' }], 1000, 16000)
    expect(r.count).toBe(1)
    expect(r.totalOverlapMs).toBe(50)
    expect(r.longestOverlapMs).toBe(50)
    expect(r.crossingEndCount).toBe(1)
    expect(r.longestFullTaskMs).toBe(200)
  })

  it('5. excludes tasks outside the scenario', () => {
    const before = { startTime: 100, duration: 50, name: 'before' }
    const after = { startTime: 17000, duration: 50, name: 'after' }
    const r = summarizeLongTasks([before, after], 1000, 16000)
    expect(r.count).toBe(0)
    expect(r.totalOverlapMs).toBe(0)
  })

  it('6. isolates multiple consecutive scenarios', () => {
    const entries = [
      { startTime: 500, duration: 100, name: 'warmup' },
      { startTime: 1500, duration: 100, name: 'hero' },
      { startTime: 16500, duration: 100, name: 'tech' },
    ]
    const hero = summarizeLongTasks(entries, 1000, 16000)
    const tech = summarizeLongTasks(entries, 16000, 31000)
    expect(hero.totalOverlapMs).toBe(100)
    expect(tech.totalOverlapMs).toBe(100)
    expect(hero.totalOverlapMs).toBeLessThanOrEqual(hero.observationWindowMs)
    expect(tech.totalOverlapMs).toBeLessThanOrEqual(tech.observationWindowMs)
  })

  it('7. reports unsupported API as null, not zero', () => {
    const r = unsupportedLongTasks(1000, 16000)
    expect(r.supported).toBe(false)
    expect(r.count).toBeNull()
    expect(r.totalOverlapMs).toBeNull()
  })

  it('8. prevents duplicate entries', () => {
    const e = { startTime: 2000, duration: 100, name: 'task' }
    expect(dedupeLongTasks([e, { ...e }, e])).toHaveLength(1)
    const r = summarizeLongTasks([e, { ...e }, e], 1000, 16000)
    expect(r.count).toBe(1)
    expect(r.totalOverlapMs).toBe(100)
  })
})

describe('summarizeFrameIntervals', () => {
  it('reports all thresholds, percentages and mean from raw samples', () => {
    const r = summarizeFrameIntervals([16, 16.7, 18, 34, 60])
    expect(r.sampleCount).toBe(5)
    expect(r.meanMs).toBeCloseTo(28.94, 1)
    expect(r.over16_67).toBe(4)
    expect(r.over17).toBe(3)
    expect(r.over33_3).toBe(2)
    expect(r.over50).toBe(1)
    expect(r.pctOver17).toBeCloseTo(60, 5)
    expect(r.approxCallbackHz).toBeGreaterThan(0)
  })

  it('returns null statistics for an empty sample set', () => {
    const r = summarizeFrameIntervals([])
    expect(r.sampleCount).toBe(0)
    expect(r.medianMs).toBeNull()
    expect(r.pctOver17).toBeNull()
  })

  it('estimates refresh interval only from a stable calibration', () => {
    expect(estimateRefreshInterval([16.6, 16.7, 16.7, 16.8, 16.7, 16.6, 16.7, 16.8, 16.7, 16.7])).toBeCloseTo(16.7, 1)
    expect(estimateRefreshInterval([16, 16.7, 33, 16, 17, 50, 16, 16.7, 16, 16])).toBeNull()
  })
})
