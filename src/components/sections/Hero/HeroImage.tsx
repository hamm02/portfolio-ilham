import { motion } from "framer-motion";

export default function HeroImage() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 40,
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: [0, -10, 0],
      }}
      transition={{
        opacity: {
          duration: 0.8,
        },
        x: {
          duration: 0.8,
        },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="
        relative
        flex
        h-full
        w-full
        items-center
        justify-center
        lg:justify-end
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          h-[280px]
          w-[280px]
          rounded-full
          bg-sky-200/60
          blur-[90px]
          sm:h-[380px]
          sm:w-[380px]
          sm:blur-[110px]
          lg:h-[480px]
          lg:w-[480px]
          lg:blur-[120px]
        "
      />

      {/* Circle */}
      <div className="absolute left-[10%] top-20 h-4 w-4 rounded-full bg-sky-400 sm:left-6 sm:h-5 sm:w-5" />

      <div className="absolute right-[10%] top-32 h-3 w-3 rounded-full bg-sky-300 sm:right-10 sm:h-4 sm:w-4" />

      <div className="absolute bottom-24 left-[15%] h-3 w-3 rounded-full bg-sky-200 sm:left-14 sm:h-4 sm:w-4" />

      <div className="absolute right-[5%] bottom-12 h-3 w-3 rounded-full bg-sky-500 sm:right-0 sm:h-4 sm:w-4" />

      {/* Image */}
      <motion.img
        src="/images/yudis.png"
        alt="Ilham Abi Gumelar"
        whileHover={{
          scale: 1.02,
        }}
        transition={{
          duration: 0.3,
        }}
        className="
          relative
          z-10
          w-[300px]
          select-none
          object-contain
          drop-shadow-[0_40px_40px_rgba(0,0,0,.18)]
          -translate-y-10

          sm:w-[420px]
          sm:-translate-y-12

          md:w-[500px]
          md:-translate-y-14

          lg:w-[650px]
          lg:-translate-y-16
        "
      />
    </motion.div>
  );
}