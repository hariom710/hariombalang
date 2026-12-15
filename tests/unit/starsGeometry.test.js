import { describe, expect, it } from 'vitest'
import * as random from 'maath/random/dist/maath-random.esm.js'
import { BufferAttribute, BufferGeometry } from 'three'

// Reproduces the source of Stars.jsx:10 / :23 without modifying application code.
function buildStars() {
  const array = new Float32Array(5000)
  random.inSphere(array, { radius: 1.2 })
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

  it.fails('position buffer has integer vertex count and complete XYZ groups', () => {
    const { array, attribute } = buildStars()
    expect(array.length % attribute.itemSize).toBe(0)
    expect(Number.isInteger(attribute.count)).toBe(true)
  })

  it.fails('bounding sphere center and radius are finite', () => {
    const { geometry } = buildStars()
    geometry.computeBoundingSphere()
    expect(Number.isFinite(geometry.boundingSphere.radius)).toBe(true)
    expect(Number.isFinite(geometry.boundingSphere.center.z)).toBe(true)
  })
})
