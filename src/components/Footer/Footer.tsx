import { ArrowUp } from "lucide-react";

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* FOOTER */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-6 sm:px-8 lg:px-12">
          <p className="text-center text-sm text-neutral-400">
            © 2026 Ilham Abi Gumelar
          </p>
        </div>
      </footer>

      {/* SCROLL TO TOP */}
      <button
        type="button"
        onClick={handleBackToTop}
        aria-label="Scroll to top"
        className="
          fixed
          bottom-6
          right-6
          z-50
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
          shadow-md
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-sky-200
          hover:bg-sky-50
          hover:text-sky-500
          sm:bottom-8
          sm:right-8
        "
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
