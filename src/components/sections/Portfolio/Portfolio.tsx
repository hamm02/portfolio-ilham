import { useState } from "react";
import { motion } from "framer-motion";

import Projects from "./Projects";
import Certificates from "./Certificates";
import TechStack from "./TechStack";

type Tab = "projects" | "certificates" | "techstack";

const tabs: { id: Tab; label: string }[] = [
  {
    id: "projects",
    label: "Projects",
  },
  {
    id: "certificates",
    label: "Certificates",
  },
  {
    id: "techstack",
    label: "Tech Stack",
  },
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");

  return (
    <section
      id="portfolio"
      className="relative bg-white py-24 sm:py-28 lg:py-32"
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
          className="text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-sky-500">
            Portfolio
          </p>

          <h2 className="text-4xl font-black tracking-tight text-neutral-900 sm:text-5xl">
            Explore my work
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-neutral-500">
            Beberapa project, sertifikat, dan teknologi yang saya gunakan
            selama proses belajar dan mengembangkan kemampuan di bidang
            teknologi.
          </p>
        </motion.div>

        {/* TABS */}
        <div className="mt-12 flex justify-center">
          <div className="flex flex-wrap justify-center gap-2 rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    relative
                    rounded-xl
                    px-5
                    py-3
                    text-sm
                    font-semibold
                    transition-all
                    duration-300
                    sm:px-6
                    ${
                      isActive
                        ? "bg-sky-400 text-white shadow-md shadow-sky-200"
                        : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
                    }
                  `}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* CONTENT */}
        <motion.div
          key={activeTab}
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.4,
          }}
          className="mt-14"
        >
          {activeTab === "projects" && <Projects />}

          {activeTab === "certificates" && <Certificates />}

          {activeTab === "techstack" && <TechStack />}
        </motion.div>
      </div>
    </section>
  );
}