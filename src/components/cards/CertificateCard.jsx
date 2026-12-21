import { Tilt } from "../ui/Tilt"
import { usePrefersReducedMotion } from "../../utils/usePrefersReducedMotion"
import { motion } from "framer-motion"
import { fadeIn } from "../../utils/motion"

const CertificateCard = ({ index, name, issuer, date, description, tags, image, credential_link }) => {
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
          speed: 450,
        }}
        className="bg-ternary p-5 rounded-2xl gradient-border-hover w-full h-full min-w-0"
      >
        <div className="relative w-full h-[230px]">
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-2xl"
          />
          <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
            <div
              onClick={() => window.open(credential_link, "_blank", "noopener,noreferrer")}
              className="black-gradient w-10 h-10 rounded-full justify-center flex items-center cursor-pointer"
            >
              <span className="text-white text-[16px] font-bold">🔗</span>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px]">{name}</h3>
          <p className="mt-1 text-[#915eff] text-[14px] font-semibold">
            {issuer} &bull; {date}
          </p>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p key={tag.name} className={`text-[14px] ${tag.color}`}>
              #{tag.name}
            </p>
          ))}
        </div>

        <div className="mt-4">
          <a
            href={credential_link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#915eff] text-[14px] underline hover:text-white transition-colors"
          >
            View Credential →
          </a>
        </div>
      </Tilt>
    </motion.div>
  )
}

export default CertificateCard
