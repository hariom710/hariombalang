import PropTypes from 'prop-types'

export const ComputersFallback = () => (
  <div
    data-testid="computers-fallback"
    role="img"
    aria-label="Interactive 3D workstation unavailable — static fallback active"
    className="w-full h-full flex items-end justify-center pb-28 pointer-events-none select-none"
  >
    <div className="px-5 py-3 rounded-xl border border-secondary/30 bg-tertiary/70 text-secondary text-sm">
      Interactive 3D workstation preview unavailable on this device.
    </div>
  </div>
)

export const EarthFallback = () => (
  <div
    data-testid="earth-fallback"
    role="img"
    aria-label="Interactive 3D globe unavailable — static fallback active"
    className="w-full h-full flex items-center justify-center p-6"
  >
    <div className="w-56 h-56 rounded-full border border-[#915eff]/40 bg-gradient-to-br from-[#1d1836] via-tertiary to-primary flex items-center justify-center shadow-card text-center px-4">
      <span className="text-secondary text-sm">3D globe preview unavailable</span>
    </div>
  </div>
)

export const StarsFallback = () => (
  <div
    data-testid="stars-fallback"
    aria-hidden="true"
    className="w-full h-full absolute inset-0 z-[0] pointer-events-none"
    style={{
      background:
        'radial-gradient(circle at 50% 40%, rgba(145, 94, 255, 0.12), transparent 65%)',
    }}
  />
)

export const BallFallback = ({ icon, name }) => (
  <img
    src={icon}
    alt={name || 'Technology icon'}
    className="w-20 h-20 object-contain"
    data-testid="ball-fallback"
  />
)

BallFallback.propTypes = {
  icon: PropTypes.string.isRequired,
  name: PropTypes.string,
}
