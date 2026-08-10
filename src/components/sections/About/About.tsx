import { motion } from "framer-motion";

const facts = [
  {
    title: "Education",
    value: "Informatics Engineering",
  },
  {
    title: "Status",
    value: "Fresh Graduate",
  },
  {
    title: "Focus",
    value: "Web Development",
  },
  {
    title: "Currently",
    value: "Building & Learning",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-neutral-50 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* HEADER */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-sky-500">
            About Me
          </p>

          <h2 className="text-4xl font-black tracking-tight text-neutral-900 sm:text-5xl">
            Get to know me better
          </h2>

          <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-sky-400" />
        </motion.div>

        {/* CONTENT */}
        <div className="grid items-center gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* LEFT VISUAL */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative flex justify-center"
          >
            {/* Glow */}
            <div className="absolute h-64 w-64 rounded-full bg-sky-200/50 blur-[100px]" />

            {/* PHOTO */}
            <motion.div
              whileHover={{
                y: -6,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
                group
                relative
                h-[360px]
                w-[280px]
                overflow-hidden
                rounded-[40px]
                bg-neutral-100
                shadow-xl
                sm:h-[420px]
                sm:w-[330px]
              "
            >
              <img
                src="/images/profile-about.jpg"
                alt="Ilham Abi Gumelar"
                className="
                  h-full
                  w-full
                  object-cover
                  object-center
                  grayscale-[15%]
                  transition-all
                  duration-500
                  group-hover:scale-105
                  group-hover:grayscale-0
                "
              />

              {/* IMAGE OVERLAY */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-neutral-900/20
                  via-transparent
                  to-transparent
                  opacity-0
                  transition-opacity
                  duration-500
                  group-hover:opacity-100
                "
              />
            </motion.div>

            {/* Decorative circles */}
            <div className="absolute -left-2 top-10 h-4 w-4 rounded-full bg-sky-400 sm:left-4" />

            <div className="absolute -right-2 bottom-16 h-5 w-5 rounded-full bg-sky-200 sm:right-4" />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
          >
            <p className="text-2xl font-bold leading-tight text-neutral-900 sm:text-3xl">
              Hello, I'm Ilham Abi Gumelar.
            </p>

            <div className="mt-6 space-y-5 text-base leading-8 text-neutral-500">
              <p>
                Saya merupakan lulusan Teknik Informatika yang memiliki
                ketertarikan pada web development dan teknologi digital.
                Selama menempuh pendidikan, saya terbiasa mengembangkan
                berbagai project sebagai bagian dari proses belajar dan
                eksplorasi teknologi.
              </p>

              <p>
                Bagi saya, coding bukan sekadar menulis baris kode, tetapi
                tentang bagaimana teknologi dapat digunakan untuk menyelesaikan
                masalah dan menciptakan sesuatu yang benar-benar berguna.
              </p>

              <p>
                Saat ini saya terus mengembangkan kemampuan dalam membangun
                website yang modern, responsif, dan mudah digunakan. Saya juga
                terbuka untuk mempelajari teknologi baru dan mendapatkan
                pengalaman profesional melalui lingkungan kerja yang nyata.
              </p>
            </div>

            {/* FACTS */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {facts.map((fact, index) => (
                <motion.div
                  key={fact.title}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="
                    rounded-2xl
                    border
                    border-neutral-200
                    bg-white
                    p-5
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-sky-200
                    hover:shadow-lg
                  "
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-500">
                    {fact.title}
                  </p>

                  <p className="mt-2 text-sm font-semibold text-neutral-800">
                    {fact.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}