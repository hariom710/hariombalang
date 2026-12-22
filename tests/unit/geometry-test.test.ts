import { describe, it, expect } from 'vitest'
import * as THREE from 'three'
import {
  generateStarPositions,
  STAR_COORDINATE_COUNT,
  STAR_COORDINATE_STRIDE,
} from '../../src/utils/starsGeometry.js'

describe('REL-02: Stars Geometry Production Verification', () => {
  it('generates 4998 finite coordinates divisible by stride 3 (1666 XYZ points)', () => {
    const positions = generateStarPositions()

    expect(positions).toBeInstanceOf(Float32Array)
    expect(positions.length).toBe(STAR_COORDINATE_COUNT)
    expect(positions.length % STAR_COORDINATE_STRIDE).toBe(0)
    expect(positions.length / STAR_COORDINATE_STRIDE).toBe(1666)

    for (let i = 0; i < positions.length; i += 1) {
      expect(Number.isFinite(positions[i])).toBe(true)
    }
  })

  it('produces a valid finite bounding sphere in THREE.BufferGeometry', () => {
    const positions = generateStarPositions()
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, STAR_COORDINATE_STRIDE))
    geometry.computeBoundingSphere()

    expect(geometry.boundingSphere).not.toBeNull()
    expect(Number.isFinite(geometry.boundingSphere!.radius)).toBe(true)
    expect(geometry.boundingSphere!.radius).toBeGreaterThan(0)
    expect(geometry.boundingSphere!.radius).toBeLessThanOrEqual(2.5)

    geometry.dispose()
  })

  it('rejects non-divisible-by-3 buffer lengths such as the defective 5000 count', () => {
    expect(5000 % STAR_COORDINATE_STRIDE).toBe(2)
    expect(() => generateStarPositions(5000)).toThrow(RangeError)
    expect(() => generateStarPositions(0)).toThrow(RangeError)
  })
})
