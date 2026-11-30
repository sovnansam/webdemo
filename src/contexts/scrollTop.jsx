import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";

const ScrollToTopButton = ({ threshold = 300, label }) => {
  const { currentLanguage } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const resolvedLabel =
    label ??
    (currentLanguage === "km" ? "រមូរទៅលើបំផុត" : "Scroll to top");

  useEffect(() => {
    let ticking = false;

    const updateVisibility = () => {
      const scrollY = window.scrollY ?? window.pageYOffset ?? 0;
      const shouldShow = scrollY > threshold;
      setIsVisible((prev) => (prev !== shouldShow ? shouldShow : prev));
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateVisibility);
        ticking = true;
      }
    };

    updateVisibility();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={resolvedLabel}
          title={resolvedLabel}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 16, scale: 0.9 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, scale: 0.92 }
          }
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.07, y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          className="
            group fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40
            flex h-12 w-12 items-center justify-center rounded-full
            border border-white/20
            bg-gradient-to-tr from-indigo-600 via-blue-600 to-sky-500
            text-white
            shadow-lg shadow-slate-950/30 ring-1 ring-black/10
            transition-shadow duration-200
            hover:shadow-xl hover:shadow-blue-600/35
            focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400/50
            cursor-pointer
          "
        >
          {/* Circular Scroll Progress Ring */}
          {!prefersReducedMotion && (
            <svg
              viewBox="0 0 48 48"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            >
              <circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-white/20"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                style={{ pathLength: smoothProgress }}
                className="text-sky-200"
              />
            </svg>
          )}

          {/* Up Arrow Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.25}
            aria-hidden="true"
            className="relative z-10 h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 15.75l7.5-7.5 7.5 7.5"
            />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTopButton;