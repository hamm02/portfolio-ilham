import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Intro from "./components/Intro";
import Navbar from "./components/layout/Navbar";

import Hero from "./components/sections/Hero/Hero";
import About from "./components/sections/About/About";
import Portfolio from "./components/sections/Portfolio/Portfolio";
import Contact from "@/components/sections/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <Intro
          key="intro"
          onFinish={() => setLoading(false)}
        />
      ) : (
        <motion.main
          key="home"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.8,
          }}
          className="min-h-screen bg-white text-neutral-900"
        >
          <Navbar />

          <main>
            {/* HOME */}
            <section id="home">
              <Hero />
            </section>

            {/* ABOUT */}
            <About />
            {/* Nanti kita isi */}

            {/* PORTFOLIO */}
            <Portfolio />
            {/* Nanti kita isi */}

            {/* CONTACT */}
            <Contact />
            {/* Nanti kita isi */}

            {/* FOOTER */}
            <Footer />
            {/* Nanti kita isi */}
          </main>
        </motion.main>
      )}
    </AnimatePresence>
  );
}

export default App;