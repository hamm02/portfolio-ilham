import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Portfolio",
    href: "#portfolio",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{
        opacity: 0,
        y: -20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
        delay: 0.2,
      }}
      className={`
        fixed
        inset-x-0
        top-0
        z-50
        transition-all
        duration-300
        ${
          isScrolled
            ? "border-b border-neutral-200/70 bg-white/80 shadow-sm backdrop-blur-lg"
            : "bg-transparent"
        }
      `}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* LOGO + NAME */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="group flex items-center gap-3"
        >
          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              overflow-hidden
              rounded-xl
              transition-transform
              duration-300
              group-hover:scale-105
            "
          >
            <img
              src="/logo4.svg"
              alt="Ilham Abi Gumelar"
              className="h-full w-full object-contain"
            />
          </div>

          <span
            className="
              text-sm
              font-bold
              tracking-tight
              text-neutral-900
              transition-colors
              duration-300
              group-hover:text-sky-500
              sm:text-base
            "
          >
            Ilham Abi Gumelar
          </span>
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="
                group
                relative
                text-sm
                font-medium
                text-neutral-600
                transition-colors
                duration-300
                hover:text-sky-500
              "
            >
              {item.label}

              <span
                className="
                  absolute
                  -bottom-2
                  left-0
                  h-[2px]
                  w-0
                  rounded-full
                  bg-sky-400
                  transition-all
                  duration-300
                  group-hover:w-full
                "
              />
            </a>
          ))}
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-lg
            text-neutral-800
            transition
            duration-300
            hover:bg-sky-50
            hover:text-sky-500
            md:hidden
          "
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.25,
              ease: "easeInOut",
            }}
            className="
              overflow-hidden
              border-t
              border-neutral-200/70
              bg-white/95
              backdrop-blur-lg
              md:hidden
            "
          >
            <div className="mx-auto flex max-w-7xl flex-col px-6 py-4">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={handleNavClick}
                  initial={{
                    opacity: 0,
                    x: -10,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: index * 0.05,
                  }}
                  className="
                    border-b
                    border-neutral-100
                    py-4
                    text-sm
                    font-medium
                    text-neutral-700
                    transition-colors
                    duration-300
                    last:border-b-0
                    hover:text-sky-500
                  "
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}