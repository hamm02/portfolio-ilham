import { motion } from "framer-motion";
import { Code2, UserRound } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { container, fadeUp } from "../lib/animations";
import { useEffect } from "react";

type IntroProps = {
  onFinish: () => void;
};

function Intro({ onFinish }: IntroProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      exit={{
        opacity: 0,
        filter: "blur(10px)",
      }}
      transition={{
        duration: 0.7,
      }}
      className="
      fixed
      inset-0
      z-50
      flex
      flex-col
      items-center
      justify-center
      bg-white
      text-neutral-900
    "
    >
      {/* ICONS */}
      <motion.div variants={fadeUp} className="mb-5 flex items-center gap-6">
        {/* CODE */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.6,
          }}
          className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          bg-neutral-100
          text-neutral-600
        "
        >
          <Code2 className="h-5 w-5" />
        </motion.div>

        {/* USER */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.75,
          }}
          className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          bg-sky-50
          text-sky-500
        "
        >
          <UserRound className="h-5 w-5" />
        </motion.div>

        {/* GITHUB */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.9,
          }}
          className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          bg-neutral-100
          text-neutral-800
        "
        >
          <SiGithub className="h-5 w-5" />
        </motion.div>
      </motion.div>

      {/* TITLE */}
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="
        text-5xl
        font-bold
        tracking-tight
        sm:text-6xl
      "
      >
        Portfolio Ilham
      </motion.h1>

      {/* DESCRIPTION */}
      <motion.p
        variants={fadeUp}
        className="
        mt-4
        text-sm
        text-neutral-400
        sm:text-base
      "
      >
        Building modern web experiences.
      </motion.p>

      {/* PROGRESS BAR */}
      <motion.div
        variants={fadeUp}
        className="
        mt-10
        h-[2px]
        w-48
        overflow-hidden
        rounded-full
        bg-neutral-200
        sm:w-60
      "
      >
        <motion.div
          className="h-full bg-sky-400"
          initial={{
            width: 0,
          }}
          animate={{
            width: "100%",
          }}
          transition={{
            duration: 1,
            delay: 0.5,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export default Intro;
