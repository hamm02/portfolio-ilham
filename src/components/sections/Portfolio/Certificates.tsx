import { motion } from "framer-motion";

const courses = [
  "Automating Real-World Tasks with Python",
  "Configuration Management and the Cloud",
  "Crash Course on Python",
  "Introduction to Git and GitHub",
  "Troubleshooting and Debugging Techniques",
  "Using Python to Interact with the Operating System",
];

const topics = [
  "Python",
  "Automation",
  "Git",
  "GitHub",
  "Debugging",
  "Cloud",
];

const pkmTopics = [
  "MobileNetV2",
  "Deep Learning",
  "CNN",
  "Computer Vision",
];

export default function Certificates() {
  return (
    <div>
      {/* FEATURED CERTIFICATE */}
      <motion.article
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
          amount: 0.2,
        }}
        transition={{
          duration: 0.6,
        }}
        className="
          overflow-hidden
          rounded-3xl
          border
          border-neutral-200
          bg-neutral-50
          shadow-sm
        "
      >
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          {/* CERTIFICATE IMAGE */}
          <div
            className="
              relative
              flex
              min-h-[280px]
              items-center
              justify-center
              overflow-hidden
              bg-neutral-100
              p-6
              sm:min-h-[380px]
              sm:p-8
            "
          >
            {/* Glow */}
            <div className="absolute h-72 w-72 rounded-full bg-sky-200/40 blur-[100px]" />

            {/* Certificate */}
            <motion.img
              src="/images/certificates/google-it-automation-python.png"
              alt="Google IT Automation with Python Certificate"
              whileHover={{
                scale: 1.02,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
                relative
                z-10
                w-full
                max-w-xl
                rounded-2xl
                object-contain
                shadow-lg
              "
            />
          </div>

          {/* CONTENT */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-500">
              Professional Certificate
            </p>

            <h3 className="mt-4 text-3xl font-black leading-tight text-neutral-900 sm:text-4xl">
              Google IT Automation with Python
            </h3>

            <p className="mt-3 font-medium text-neutral-500">
              Coursera
            </p>

            <p className="mt-6 leading-8 text-neutral-500">
              Professional Certificate yang berfokus pada penggunaan Python
              untuk automation serta pengembangan kemampuan dalam
              troubleshooting, Git dan GitHub, cloud configuration, dan
              pengelolaan sistem operasi.
            </p>

            {/* TOPICS */}
            <div className="mt-7 flex flex-wrap gap-2">
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="
                    rounded-lg
                    bg-sky-50
                    px-3
                    py-1.5
                    text-xs
                    font-semibold
                    text-sky-600
                  "
                >
                  {topic}
                </span>
              ))}
            </div>

            {/* BUTTON */}
            <div className="mt-8">
              <a
                href="https://coursera.org/verify/professional-cert/SR52VUPXB6EU"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-xl
                  bg-neutral-900
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-sky-500
                  hover:shadow-lg
                "
              >
                View Certificate
              </a>
            </div>
          </div>
        </div>
      </motion.article>

      {/* COURSES */}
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
          amount: 0.2,
        }}
        transition={{
          duration: 0.6,
          delay: 0.1,
        }}
        className="mt-12"
      >
        {/* HEADER */}
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Courses Included
          </p>

          <h3 className="mt-2 text-2xl font-bold text-neutral-900">
            What I Learned
          </h3>
        </div>

        {/* COURSE LIST */}
        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((course, index) => (
            <motion.div
              key={course}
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
                amount: 0.2,
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
              className="
                group
                rounded-2xl
                border
                border-neutral-200
                bg-white
                p-5
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-sky-200
                hover:shadow-md
              "
            >
              <div className="flex items-start gap-4">
                {/* NUMBER */}
                <div
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-sky-50
                    text-sm
                    font-bold
                    text-sky-500
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* COURSE NAME */}
                <p className="pt-1 text-sm font-semibold leading-6 text-neutral-700 transition-colors duration-300 group-hover:text-sky-600">
                  {course}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* PKM CERTIFICATE */}
      <motion.article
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
          amount: 0.2,
        }}
        transition={{
          duration: 0.6,
          delay: 0.1,
        }}
        className="
          mt-12
          overflow-hidden
          rounded-3xl
          border
          border-neutral-200
          bg-neutral-50
          shadow-sm
        "
      >
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          {/* CERTIFICATE IMAGE */}
          <div
            className="
              relative
              flex
              min-h-[280px]
              items-center
              justify-center
              overflow-hidden
              bg-neutral-100
              p-6
              sm:min-h-[380px]
              sm:p-8
            "
          >
            {/* Glow */}
            <div className="absolute h-72 w-72 rounded-full bg-sky-200/40 blur-[100px]" />

            {/* Certificate */}
            <motion.img
              src="/images/certificates/sertifikat-pkm-ai.png"
              alt="Sertifikat PKM Artikel Ilmiah"
              whileHover={{
                scale: 1.02,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
                relative
                z-10
                w-full
                max-w-xl
                rounded-2xl
                object-contain
                shadow-lg
              "
            />
          </div>

          {/* CONTENT */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-500">
              Academic Achievement
            </p>

            <h3 className="mt-4 text-3xl font-black leading-tight text-neutral-900 sm:text-4xl">
              PKM Artikel Ilmiah
            </h3>

            <p className="mt-3 font-medium leading-6 text-neutral-500">
              Implementasi Arsitektur MobileNetV2 pada Deteksi Penyakit Daun
              Mangga
            </p>

            <p className="mt-6 leading-8 text-neutral-500">
              Karya ilmiah yang membahas implementasi arsitektur MobileNetV2
              untuk mendeteksi penyakit pada daun mangga menggunakan pendekatan
              deep learning dan computer vision.
            </p>

            {/* TOPICS */}
            <div className="mt-7 flex flex-wrap gap-2">
              {pkmTopics.map((topic) => (
                <span
                  key={topic}
                  className="
                    rounded-lg
                    bg-sky-50
                    px-3
                    py-1.5
                    text-xs
                    font-semibold
                    text-sky-600
                  "
                >
                  {topic}
                </span>
              ))}
            </div>

            {/* BUTTON */}
            <div className="mt-8">
              <a
                href="/certificates/sertifikat-pkm-ai.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-xl
                  bg-neutral-900
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-sky-500
                  hover:shadow-lg
                "
              >
                View Certificate
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}