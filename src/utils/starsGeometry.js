import * as random from 'maath/random/dist/maath-random.esm'

export const STAR_COORDINATE_COUNT = 4998
export const STAR_COORDINATE_STRIDE = 3

/**
 * Generates finite 3D XYZ coordinates for the Stars point cloud.
 * Ensures buffer length is divisible by 3 (1666 complete points) so
 * Three.js BufferGeometry.computeBoundingSphere() never receives NaN.
 */
export function generateStarPositions(
  coordinateCount = STAR_COORDINATE_COUNT,
  radius = 1.2,
) {
  if (coordinateCount <= 0 || coordinateCount % STAR_COORDINATE_STRIDE !== 0) {
    throw new RangeError(
      `Star coordinateCount (${coordinateCount}) must be a positive multiple of ${STAR_COORDINATE_STRIDE}`,
    )
  }

  const buffer = new Float32Array(coordinateCount)
  const positions = random.inSphere(buffer, { radius })

  for (let i = 0; i < positions.length; i += 1) {
    if (!Number.isFinite(positions[i])) {
      positions[i] = 0
    }
  }

  return positions
}
