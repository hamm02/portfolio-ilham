import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiPhp,
  SiLaravel,
  SiIonic,
  SiWordpress,
  SiPython,
  SiTensorflow,
  SiKeras,
  SiArduino,
  SiFigma,
  SiGit,
  SiGithub,
  SiVite,
} from "react-icons/si";
import { FaMicrochip } from "react-icons/fa";

type Technology = {
  name: string;
  category: string;
  level: string;
  icon: React.ElementType;
  color: string;
};

const categories: {
  title: string;
  description: string;
  technologies: Technology[];
}[] = [
  {
    title: "Frontend",
    description:
      "Teknologi yang saya gunakan untuk membangun antarmuka website.",
    technologies: [
      {
        name: "HTML",
        category: "Frontend",
        level: "Comfortable",
        icon: SiHtml5,
        color: "#E34F26",
      },
      {
        name: "CSS",
        category: "Frontend",
        level: "Comfortable",
        icon: SiCss,
        color: "#1572B6",
      },
      {
        name: "JavaScript",
        category: "Frontend",
        level: "Intermediate",
        icon: SiJavascript,
        color: "#F7DF1E",
      },
      {
        name: "React",
        category: "Frontend",
        level: "Intermediate",
        icon: SiReact,
        color: "#61DAFB",
      },
      {
        name: "TypeScript",
        category: "Frontend",
        level: "Learning",
        icon: SiTypescript,
        color: "#3178C6",
      },
      {
        name: "Tailwind CSS",
        category: "Frontend",
        level: "Intermediate",
        icon: SiTailwindcss,
        color: "#06B6D4",
      },
    ],
  },

  {
    title: "Backend",
    description:
      "Teknologi yang saya gunakan untuk membangun logic dan sistem aplikasi.",
    technologies: [
      {
        name: "PHP",
        category: "Backend",
        level: "Intermediate",
        icon: SiPhp,
        color: "#777BB4",
      },
      {
        name: "Laravel",
        category: "Backend",
        level: "Intermediate",
        icon: SiLaravel,
        color: "#FF2D20",
      },
    ],
  },

  {
    title: "Mobile & CMS",
    description:
      "Teknologi untuk pengembangan aplikasi mobile dan website berbasis CMS.",
    technologies: [
      {
        name: "Ionic",
        category: "Mobile",
        level: "Intermediate",
        icon: SiIonic,
        color: "#3880FF",
      },
      {
        name: "WordPress",
        category: "CMS",
        level: "Intermediate",
        icon: SiWordpress,
        color: "#21759B",
      },
    ],
  },

  {
    title: "AI, IoT & Tools",
    description:
      "Teknologi yang saya gunakan dalam project AI, IoT, dan workflow development.",
    technologies: [
      {
        name: "Python",
        category: "AI",
        level: "Intermediate",
        icon: SiPython,
        color: "#3776AB",
      },
      {
        name: "TensorFlow",
        category: "AI",
        level: "Intermediate",
        icon: SiTensorflow,
        color: "#FF6F00",
      },
      {
        name: "Keras",
        category: "AI",
        level: "Intermediate",
        icon: SiKeras,
        color: "#D00000",
      },
      {
        name: "ESP32-CAM",
        category: "IoT",
        level: "Intermediate",
        icon: FaMicrochip,
        color: "#E7352C",
      },
      {
        name: "Arduino",
        category: "IoT",
        level: "Intermediate",
        icon: SiArduino,
        color: "#00979D",
      },
      {
        name: "Figma",
        category: "Tools",
        level: "Intermediate",
        icon: SiFigma,
        color: "#F24E1E",
      },
      {
        name: "Git",
        category: "Tools",
        level: "Intermediate",
        icon: SiGit,
        color: "#F05032",
      },
      {
        name: "GitHub",
        category: "Tools",
        level: "Intermediate",
        icon: SiGithub,
        color: "#181717",
      },
      {
        name: "Vite",
        category: "Tools",
        level: "Learning",
        icon: SiVite,
        color: "#646CFF",
      },
    ],
  },
];

export default function TechStack() {
  return (
    <div className="space-y-12">
      {categories.map((category, categoryIndex) => (
        <motion.div
          key={category.title}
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
            delay: categoryIndex * 0.05,
          }}
        >
          {/* CATEGORY HEADER */}
          <div className="mb-6">
            <h3 className="text-2xl font-black text-neutral-900">
              {category.title}
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
              {category.description}
            </p>
          </div>

          {/* TECHNOLOGIES */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.technologies.map((technology, index) => {
              const Icon = technology.icon;

              return (
                <motion.div
                  key={technology.name}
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
                  whileHover={{
                    y: -5,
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
                    hover:border-sky-200
                    hover:shadow-lg
                  "
                >
                  {/* TECHNOLOGY INFO */}
                  <div className="flex items-center gap-4">
                    {/* ICON */}
                    <div
                      className="
                        flex
                        h-12
                        w-12
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-neutral-50
                        transition-all
                        duration-300
                        group-hover:scale-110
                        group-hover:bg-sky-50
                      "
                    >
                      <Icon
                        className="text-2xl"
                        style={{
                          color: technology.color,
                        }}
                      />
                    </div>

                    {/* NAME */}
                    <div className="min-w-0">
                      <h4 className="truncate font-bold text-neutral-900">
                        {technology.name}
                      </h4>

                      <p className="mt-1 text-xs text-neutral-400">
                        {technology.category}
                      </p>
                    </div>
                  </div>

                  {/* EXPERIENCE */}
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs font-medium text-neutral-400">
                      Experience
                    </span>

                    <span
                      className="
                        rounded-full
                        bg-neutral-100
                        px-3
                        py-1
                        text-[11px]
                        font-semibold
                        text-neutral-500
                        transition-colors
                        duration-300
                        group-hover:bg-sky-50
                        group-hover:text-sky-500
                      "
                    >
                      {technology.level}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
