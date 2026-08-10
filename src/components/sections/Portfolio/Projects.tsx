import { motion } from "framer-motion";

const projects = [
  {
    title: "Website Syifa Laundry",
    description:
      "Website pengelolaan layanan laundry yang dikembangkan untuk membantu proses pengelolaan data dan transaksi secara lebih terstruktur.",
    tech: ["PHP", "JavaScript", "CSS"],
    image: "/images/projects/syifa-laundry.png",
    link: "https://syifa-laundry.project-web.my.id",
    linkLabel: "Live Demo →",
  },
  {
    title: "LaundryIn",
    description:
      "Aplikasi mobile laundry yang dikembangkan untuk memberikan pengalaman pemesanan layanan laundry melalui perangkat mobile.",
    tech: ["Ionic", "Laravel"],
    image: "/images/projects/laundryin.png",
    link: "#",
    linkLabel: "Live Demo →",
  },
  {
    title: "Website RSUD Jatisari",
    description:
      "Website informasi rumah sakit berbasis WordPress yang digunakan untuk menyampaikan informasi layanan dan profil rumah sakit.",
    tech: ["WordPress", "CMS"],
    image: "/images/projects/rsud-jatisari.png",
    link: "https://rsudjatisari.karawangkab.go.id/",
    linkLabel: "Live Demo ↗",
  },
  {
    title: "Personal Portfolio",
    description:
      "Website portfolio pribadi untuk menampilkan project, sertifikat, teknologi, serta pengalaman dalam pengembangan aplikasi.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    image: "/images/projects/portfolio.png",
    link: "#",
    linkLabel: "Live Demo →",
  },
];

const featuredProject = {
  title: "AIoT Mango Leaf Disease Detection",
  description:
    "Sistem deteksi penyakit daun mangga secara real-time menggunakan model Convolutional Neural Network (CNN) yang terintegrasi dengan ESP32-S3-CAM untuk proses pengambilan citra.",
  tech: ["Python", "TensorFlow", "Keras", "CNN", "ESP32-S3-CAM", "IoT"],
};

export default function Projects() {
  return (
    <div className="space-y-8">
      {/* FEATURED PROJECT */}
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
          group
          overflow-hidden
          rounded-3xl
          border
          border-neutral-200
          bg-neutral-50
          transition-all
          duration-500
          hover:border-sky-200
          hover:shadow-xl
        "
      >
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          {/* IMAGE */}
          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-neutral-100 lg:min-h-[420px]">
            {/* Glow */}
            <div className="absolute h-72 w-72 rounded-full bg-sky-200/40 blur-[100px]" />

            {/* Image */}
            <img
              src="/images/projects/aiot.png"
              alt="AIoT Mango Leaf Disease Detection"
              className="relative z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Label */}
            <div className="absolute left-6 top-6 z-20">
              <span className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-600 shadow-sm backdrop-blur">
                Featured Project
              </span>
            </div>
          </div>

          {/* CONTENT */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-500">
              AI + IoT
            </p>

            <h3 className="mt-4 text-3xl font-black leading-tight text-neutral-900 sm:text-4xl">
              {featuredProject.title}
            </h3>

            <p className="mt-5 leading-8 text-neutral-500">
              {featuredProject.description}
            </p>

            {/* TECH STACK */}
            <div className="mt-7 flex flex-wrap gap-2">
              {featuredProject.tech.map((technology) => (
                <span
                  key={technology}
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
                  {technology}
                </span>
              ))}
            </div>

            {/* BUTTON */}
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                className="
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
                "
              >
                View Project →
              </button>

              <button
                type="button"
                className="
                  rounded-xl
                  border
                  border-neutral-300
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  text-neutral-700
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-sky-400
                  hover:text-sky-500
                "
              >
                GitHub ↗
              </button>
            </div>
          </div>
        </div>
      </motion.article>

      {/* OTHER PROJECTS */}
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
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
              duration: 0.5,
              delay: index * 0.08,
            }}
            className="
              group
              overflow-hidden
              rounded-3xl
              border
              border-neutral-200
              bg-white
              transition-all
              duration-300
              hover:-translate-y-2
              hover:border-sky-200
              hover:shadow-xl
            "
          >
            {/* IMAGE */}
            <div className="relative h-52 overflow-hidden bg-neutral-100">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* CONTENT */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-neutral-900">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                {project.description}
              </p>

              {/* TECH */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((technology) => (
                  <span
                    key={technology}
                    className="
                      rounded-lg
                      bg-neutral-100
                      px-3
                      py-1.5
                      text-xs
                      font-semibold
                      text-neutral-600
                      transition-colors
                      duration-300
                      group-hover:bg-sky-50
                      group-hover:text-sky-600
                    "
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* BUTTON */}
{project.link && (
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="
      mt-6
      inline-flex
      items-center
      justify-center
      rounded-xl
      border
      border-neutral-300
      px-5
      py-2.5
      text-sm
      font-semibold
      text-neutral-700
      transition-all
      duration-300
      hover:-translate-y-1
      hover:border-sky-400
      hover:text-sky-500
      hover:shadow-sm
    "
  >
    Live Demo →
  </a>
)}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
