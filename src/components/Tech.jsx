import { lazy, Suspense, useState, useEffect } from "react"
import PropTypes from "prop-types"
import { Section } from "../hoc/SectionWrapper"
import { technologies, skillCategories } from "../constants"
import { BallFallback } from "./errors/GraphicsFallbacks"
import { Badge, Card } from "./ui"
import useInViewport from "../hooks/useInViewport"

const TechBallsGrid = lazy(() =>
  import("./canvas/Ball").then((mod) => ({ default: mod.TechBallsGrid })),
)
const MAX_BALLS_MOBILE = 6

const TechFallbacks = ({ isMobile }) => (
  <div className="flex flex-row flex-wrap justify-center gap-10">
    {technologies.map((technology, index) => (
      <div className="w-28 h-28 flex items-center justify-center" key={technology.name}>
        {isMobile && index >= MAX_BALLS_MOBILE ? (
          <img
            src={technology.icon}
            alt={technology.name}
            loading="lazy"
            className="w-20 h-20 object-contain"
          />
        ) : (
          <BallFallback icon={technology.icon} name={technology.name} />
        )}
      </div>
    ))}
  </div>
)

TechFallbacks.propTypes = {
  isMobile: PropTypes.bool.isRequired,
}

const Tech = () => {
  const [isMobile, setIsMobile] = useState(false)
  const [sectionRef, shouldLoadBalls] = useInViewport({ rootMargin: "350px 0px" })

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)")
    setIsMobile(mediaQuery.matches)
    const handler = (e) => setIsMobile(e.matches)
    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [])

  return (
    <Section idName="tech" ariaLabel="Technical skills">
      <div
        ref={sectionRef}
        data-testid="tech-section"
        role="region"
        aria-label="Technologies"
      >
        {shouldLoadBalls ? (
          <Suspense fallback={<TechFallbacks isMobile={isMobile} />}>
            <TechBallsGrid
              items={technologies}
              isMobile={isMobile}
              maxBallsMobile={MAX_BALLS_MOBILE}
            />
          </Suspense>
        ) : (
          <TechFallbacks isMobile={isMobile} />
        )}

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((group) => (
            <Card key={group.category} className="p-5 flex flex-col gap-3">
              <h3 className="text-[16px] font-bold text-white">{group.category}</h3>
              <ul className="flex flex-wrap gap-2 list-none" aria-label={group.category}>
                {group.items.map((skill) => (
                  <li key={skill}>
                    <Badge>{skill}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  )
}

export default Tech
