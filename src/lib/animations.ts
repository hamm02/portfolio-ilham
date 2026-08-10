import type { Variants } from "framer-motion";

export const container: Variants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};