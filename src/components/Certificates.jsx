import PropTypes from "prop-types"
import { Tilt } from "react-tilt"
import { motion } from "framer-motion"
import { Section } from "../hoc/SectionWrapper"
import { Badge, SectionHeading } from "./ui"
import { certificates } from "../constants"
import { fadeIn } from "../utils/motion"
import { openExternalUrl } from "../utils/security"

const CertificateCard = ({ index, name, category, issuer, date, description, tags, image, credential_link }) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index % 3 * 0.5, 0.75)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary border border-[var(--color-border)] p-5 rounded-2xl gradient-border-hover sm:w-[360px] w-full"
      >
        <div className="relative w-full h-[230px]">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover rounded-2xl"
          />
          <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
            <button
              type="button"
              aria-label={`Open credential link for ${name}`}
              onClick={() => openExternalUrl(credential_link)}
              className="black-gradient w-11 h-11 rounded-full justify-center flex items-center cursor-pointer"
            >
              <span aria-hidden="true" className="text-white text-[16px] font-bold">🔗</span>
            </button>
          </div>
        </div>

        <div className="mt-5">
          {category && (
            <div className="mb-2">
              <Badge>{category}</Badge>
            </div>
          )}
          <h3 className="text-white font-bold text-[22px] leading-snug">{name}</h3>
          <p className="mt-1 text-[#c4b5fd] text-[14px] font-semibold tabular-nums">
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
            className="inline-flex items-center min-h-[44px] text-[#c4b5fd] text-[14px] underline hover:text-white transition-colors"
          >
            View Credential <span aria-hidden="true">&nbsp;→</span>
          </a>
        </div>
      </Tilt>
    </motion.div>
  )
}

CertificateCard.propTypes = {
  index: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  category: PropTypes.string,
  issuer: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  tags: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    }),
  ).isRequired,
  image: PropTypes.string.isRequired,
  credential_link: PropTypes.string.isRequired,
}

const Certificates = () => {
  return (
    <Section idName="certificates">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ type: "spring", duration: 1.25 }}
      >
        <SectionHeading subtitle="My Achievements" title="Certificates." />
      </motion.div>

      <div className="w-full flex">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Here are some of the professional certificates I have earned,
          showcasing my dedication to continuous learning and skill development
          across various domains of software engineering.
        </motion.p>
      </div>

      <div className="mt-20 flex flex-wrap gap-7">
        {certificates.map((cert, index) => (
          <CertificateCard
            key={`certificate-${index}`}
            index={index}
            {...cert}
          />
        ))}
      </div>
    </Section>
  )
}

export default Certificates