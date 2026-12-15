import * as random from 'maath/random/dist/maath-random.esm'

// Preserves the 1666 complete XYZ groups that were already rendered before the repair.
export const STAR_VERTEX_COUNT = 1666
export const STAR_RADIUS = 1.2

export function createStarPositions(vertexCount = STAR_VERTEX_COUNT) {
  return random.inSphere(new Float32Array(vertexCount * 3), { radius: STAR_RADIUS })
}
