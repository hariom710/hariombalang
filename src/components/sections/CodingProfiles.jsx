import { motion } from "framer-motion";
import { styles } from "../../styles";
import { SectionWrapper } from "../../hoc";
import { fadeIn, textVariant } from "../../utils/motion";
import { profiles } from "../../constants/codingProfiles";
import ProfileCard from "../cards/ProfileCard";

const CodingProfiles = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Where I practice</p>
        <h2 className={styles.sectionHeadText}>Coding Profiles.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I enjoy solving algorithmic problems and participating in competitive
        programming contests. Here are my profiles across various platforms.
      </motion.p>

      <div className="mt-10 flex flex-wrap justify-center items-stretch gap-6 lg:gap-8">
        {profiles.map((profile, index) => (
          <ProfileCard key={profile.name} index={index} {...profile} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(CodingProfiles, "profiles");
