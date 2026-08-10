import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail } from "lucide-react";

export default function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    // Simpan reference form sebelum await
    const form = event.currentTarget;

    setIsSending(true);
    setStatus("");

    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setStatus("success");

      // Reset form setelah berhasil
      form.reset();
    } catch (error) {
      console.error("Contact Error:", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-neutral-50 px-6 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">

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
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-500">
            Contact
          </p>

          <h2 className="mt-3 text-4xl font-black tracking-tight text-neutral-900 sm:text-5xl">
            Let&apos;s work together.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-neutral-500">
            Punya project, peluang kerja, atau sekadar ingin ngobrol?
            Feel free to reach out.
          </p>
        </motion.div>

        {/* CONTENT */}
        <div className="mt-14 grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">

          {/* LEFT */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30,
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
              duration: 0.6,
            }}
            className="flex flex-col"
          >

            {/* EMAIL */}
            <div>
              <p className="text-sm font-semibold text-neutral-400">
                Email
              </p>

              <a
                href="mailto:ilhamabigumelar@gmail.com"
                className="
                  mt-2
                  inline-flex
                  items-center
                  gap-2
                  text-base
                  font-semibold
                  text-neutral-900
                  transition-colors
                  duration-300
                  hover:text-sky-500
                "
              >
                <Mail className="h-4 w-4" />
                ilhamabigumelar@gmail.com
              </a>
            </div>

            {/* CONNECT */}
            <div className="mt-8">
              <p className="text-sm font-semibold text-neutral-400">
                Connect
              </p>

              <div className="mt-4 flex items-center gap-3">

                {/* LINKEDIN */}
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-neutral-200
                    bg-white
                    text-neutral-500
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-sky-200
                    hover:bg-sky-50
                    hover:text-sky-500
                  "
                >
                  <FaLinkedinIn className="text-lg" />
                </a>

                {/* GITHUB */}
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-neutral-200
                    bg-white
                    text-neutral-500
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-sky-200
                    hover:bg-sky-50
                    hover:text-sky-500
                  "
                >
                  <FaGithub className="text-lg" />
                </a>

                {/* EMAIL */}
                <a
                  href="mailto:ilhamabigumelar@gmail.com"
                  aria-label="Email"
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-neutral-200
                    bg-white
                    text-neutral-500
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-sky-200
                    hover:bg-sky-50
                    hover:text-sky-500
                  "
                >
                  <Mail className="h-5 w-5" />
                </a>

              </div>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{
              opacity: 0,
              x: 30,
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
              duration: 0.6,
            }}
            className="space-y-6"
          >

            {/* NAME */}
            <div>
              <label
                htmlFor="name"
                className="text-sm font-semibold text-neutral-700"
              >
                Your Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                className="
                  mt-2
                  w-full
                  rounded-xl
                  border
                  border-neutral-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-neutral-900
                  outline-none
                  transition-all
                  duration-300
                  placeholder:text-neutral-400
                  focus:border-sky-400
                  focus:ring-4
                  focus:ring-sky-100
                "
              />
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="email"
                className="text-sm font-semibold text-neutral-700"
              >
                Your Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className="
                  mt-2
                  w-full
                  rounded-xl
                  border
                  border-neutral-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-neutral-900
                  outline-none
                  transition-all
                  duration-300
                  placeholder:text-neutral-400
                  focus:border-sky-400
                  focus:ring-4
                  focus:ring-sky-100
                "
              />
            </div>

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="message"
                className="text-sm font-semibold text-neutral-700"
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="Tell me about your project or opportunity..."
                className="
                  mt-2
                  w-full
                  resize-none
                  rounded-xl
                  border
                  border-neutral-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-neutral-900
                  outline-none
                  transition-all
                  duration-300
                  placeholder:text-neutral-400
                  focus:border-sky-400
                  focus:ring-4
                  focus:ring-sky-100
                "
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isSending}
              className="
                inline-flex
                items-center
                justify-center
                rounded-xl
                bg-neutral-900
                px-6
                py-3
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-sky-500
                hover:shadow-lg
                disabled:cursor-not-allowed
                disabled:opacity-60
                disabled:hover:translate-y-0
              "
            >
              {isSending ? "Sending..." : "Send Message"}
            </button>

            {/* SUCCESS */}
            {status === "success" && (
              <p className="text-sm font-medium text-green-600">
                Message sent successfully! I&apos;ll get back to you soon.
              </p>
            )}

            {/* ERROR */}
            {status === "error" && (
              <p className="text-sm font-medium text-red-500">
                Something went wrong. Please try again.
              </p>
            )}

          </motion.form>
        </div>
      </div>
    </section>
  );
}