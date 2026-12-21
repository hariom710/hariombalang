import { motion } from "framer-motion";
import { fadeIn } from "../../utils/motion";

const ProfileCard = ({ index, name, username, url, color, icon }) => {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      variants={fadeIn("up", "spring", index * 0.2, 0.75)}
      className="coding-profile-card relative rounded-2xl p-[2px] cursor-pointer group"
    >
      {/* Rotating gradient border */}
      <div className="absolute inset-0 rounded-2xl overflow-hidden">
        <div
          className="absolute inset-[-50%] animate-spin-slow"
          style={{
            background: `conic-gradient(from 0deg, ${color}, #915eff, #00cea8, ${color})`,
          }}
        />
      </div>

      {/* Card content */}
      <div className="relative bg-tertiary rounded-2xl p-6 flex flex-col items-center gap-4 z-10 h-full">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${color}20`, color: color }}
        >
          {icon}
        </div>
        <h3 className="text-white text-[20px] font-bold text-center">{name}</h3>
        <p className="text-secondary text-[14px]">@{username}</p>
        <span className="text-cyan-400 text-[13px] group-hover:underline">
          View Profile &rarr;
        </span>
      </div>
    </motion.a>
  );
};

export default ProfileCard;
