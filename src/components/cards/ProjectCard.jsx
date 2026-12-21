import { Tilt } from "../ui/Tilt"
import { usePrefersReducedMotion } from "../../utils/usePrefersReducedMotion"
import { motion } from 'framer-motion'
import { github } from "../../assets"
import { fadeIn } from "../../utils/motion"

const ProjectCard = ({ index, name, description, tags, image, source_code_link, live_demo_link }) => {
  const reduceMotion = usePrefersReducedMotion()
  return (
    <motion.div
      variants={fadeIn("up", "spring", index % 3 * 0.5, 0.75)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="responsive-portfolio-card min-w-0"
    >
      <Tilt
        options={{
          max: reduceMotion ? 0 : 45,
          scale: 1,
          speed: 450
        }}
        className="bg-[var(--color-bg-tertiary)]  p-5 rounded-2xl gradient-border-hover w-full h-full min-w-0"
      >
        <div className="relative w-full h-[230px]">
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-2xl " />
          <div className="absolute inset-0 flex justify-end m-3 card-img_hover gap-2">
            {live_demo_link && (
              <div onClick={() => window.open(live_demo_link, "_blank", "noopener,noreferrer")} className="bg-[var(--color-border-focus)] w-10 h-10 rounded-full justify-center flex items-center cursor-pointer hover:bg-[#7a4ad4] transition-colors">
                <span className="text-white text-[18px]">🌐</span>
              </div>
            )}
            <div onClick={() => window.open(source_code_link, "_blank", "noopener,noreferrer")} className="black-gradient w-10 h-10 rounded-full justify-center flex items-center cursor-pointer">

              <img src={github} alt="github" loading="lazy" decoding="async" className="w-3/4 h-3/4 object-contain" />

            </div>
          </div>

        </div>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px] ">{name}</h3>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p key={tag.name} className={`text-[14px] ${tag.color}`}>
              #{tag.name}
            </p>
          )
          )}

        </div>

      </Tilt>

    </motion.div>
  )

}

export default ProjectCard
