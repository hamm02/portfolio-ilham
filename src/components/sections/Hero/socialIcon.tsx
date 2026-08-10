import { motion } from "framer-motion";
import type { IconType } from "react-icons";

interface SocialIconProps {
  icon: IconType;
  href: string;
  label: string;
}

export default function SocialIcon({
  icon: Icon,
  href,
  label,
}: SocialIconProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group relative flex h-10 w-10 items-center justify-center"
      whileHover={{
        y: -4,
        scale: 1.08,
      }}
      whileTap={{
        scale: 0.95,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 20,
      }}
    >
      {/* Tooltip */}
      <span
        className="
          pointer-events-none
          absolute
          -top-9
          left-1/2
          -translate-x-1/2
          whitespace-nowrap
          rounded-md
          bg-neutral-900
          px-3
          py-1.5
          text-xs
          font-medium
          text-white
          opacity-0
          shadow-lg
          transition-all
          duration-200
          group-hover:-translate-y-1
          group-hover:opacity-100
        "
      >
        {label}
      </span>

      {/* Icon */}
      <Icon
        size={22}
        className="
          text-neutral-400
          transition-all
          duration-300
          group-hover:text-sky-400
        "
      />
    </motion.a>
  );
}