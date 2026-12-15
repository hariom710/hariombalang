import { describe, expect, it } from 'vitest'
import { BufferAttribute, BufferGeometry } from 'three'
import { createStarPositions, STAR_VERTEX_COUNT } from '../../src/utils/stars'

function buildStars() {
  const array = createStarPositions()
  const attribute = new BufferAttribute(array, 3)
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', attribute)
  return { array, attribute, geometry }
}

describe('FE-I-01 / T042 stars geometry', () => {
  it('source buffer values are finite', () => {
    const { array } = buildStars()
    expect(array.some((v) => Number.isNaN(v))).toBe(false)
    expect(array.some((v) => !Number.isFinite(v))).toBe(false)
  })

  it('position buffer has integer vertex count and complete XYZ groups', () => {
    const { array, attribute } = buildStars()
    expect(array.length).toBe(STAR_VERTEX_COUNT * 3)
    expect(array.length % attribute.itemSize).toBe(0)
    expect(Number.isInteger(attribute.count)).toBe(true)
    expect(attribute.count).toBe(STAR_VERTEX_COUNT)
  })

  it('bounding sphere center and radius are finite', () => {
    const { geometry } = buildStars()
    geometry.computeBoundingSphere()
    expect(Number.isFinite(geometry.boundingSphere.radius)).toBe(true)
    expect(Number.isFinite(geometry.boundingSphere.center.x)).toBe(true)
    expect(Number.isFinite(geometry.boundingSphere.center.y)).toBe(true)
    expect(Number.isFinite(geometry.boundingSphere.center.z)).toBe(true)
  })

  it('preserves the pre-repair complete vertex count', () => {
    expect(STAR_VERTEX_COUNT).toBe(1666)
  })
})
