import { motion, type Variants } from "framer-motion";
import { Download } from "lucide-react";
import TypingText from "./TypingText";
import HeroImage from "./HeroImage";
import SocialIcon from "./socialIcon";
import { socialLinks } from "./data";

const containerVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-white pt-20">
      <div
        className="
          mx-auto
          grid
          w-full
          max-w-7xl
          grid-cols-1
          items-start
          gap-12
          px-6
          py-12
          sm:gap-16
          sm:py-16
          lg:grid-cols-2
          lg:gap-20
          lg:px-8
          lg:py-16
        "
      >
        {/* LEFT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          {/* Hello */}
          <motion.p
            variants={itemVariants}
            className="mb-4 text-base font-medium text-sky-500 sm:text-lg"
          >
            👋 Hello, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="
              text-4xl
              font-black
              leading-tight
              text-neutral-900
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
            "
          >
            ILHAM
            <br />
            ABI GUMELAR
          </motion.h1>

          {/* Typing */}
          <motion.div
            variants={itemVariants}
            className="mt-5 min-h-[40px] text-lg font-semibold sm:mt-6 sm:text-2xl"
          >
            <TypingText
              words={[
                "Informatics Engineering",
                "Fresh Graduate",
              ]}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="
              mx-auto
              mt-6
              max-w-xl
              text-sm
              leading-7
              text-neutral-500
              sm:mt-7
              sm:text-base
              sm:leading-8
              lg:mx-0
            "
          >
            Saya merupakan lulusan Teknik Informatika yang memiliki minat pada
            pengembangan website modern, responsif, dan interaktif. Saya senang
            mempelajari teknologi baru serta membangun antarmuka yang nyaman,
            cepat, dan mudah digunakan.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="
              mt-8
              flex
              flex-col
              gap-3
              sm:mt-10
              sm:flex-row
              sm:justify-center
              lg:justify-start
            "
          >
            <a
              href="/cv-ilham.pdf"
              download="CV-Ilham-Abi-Gumelar.pdf"
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-sky-400
                px-7
                py-4
                font-semibold
                text-white
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-sky-500
                hover:shadow-lg
              "
            >
              <Download size={18} className="shrink-0" />
              Download CV
            </a>

            <a
              href="#portfolio"
              className="
                inline-flex
                items-center
                justify-center
                rounded-xl
                border
                border-neutral-300
                px-7
                py-4
                font-semibold
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-sky-400
                hover:text-sky-500
              "
            >
              Explore Portfolio
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            variants={itemVariants}
            className="
              mt-8
              flex
              justify-center
              gap-5
              sm:mt-10
              sm:gap-6
              lg:justify-start
            "
          >
            {socialLinks.map((item) => (
              <SocialIcon
                key={item.label}
                icon={item.icon}
                href={item.href}
                label={item.label}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{
            opacity: 0,
            x: 40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.45,
            ease: "easeOut",
          }}
          className="
            flex
            justify-center
            lg:justify-end
          "
        >
          <HeroImage />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
          y: [0, 10, 0],
        }}
        transition={{
          opacity: {
            duration: 0.8,
            delay: 1.2,
          },
          y: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="
          absolute
          bottom-6
          left-1/2
          hidden
          -translate-x-1/2
          flex-col
          items-center
          lg:flex
        "
      >
        <span className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-neutral-400">
          Scroll
        </span>

        <div className="flex h-10 w-6 justify-center rounded-full border border-neutral-300">
          <motion.div
            animate={{
              y: [0, 14, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="mt-2 h-2 w-2 rounded-full bg-sky-400"
          />
        </div>
      </motion.div>
    </section>
  );
}