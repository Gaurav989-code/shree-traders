import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

const Hero = () => {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.7,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section className="relative isolate flex min-h-[calc(100svh-96px)] items-center overflow-hidden bg-[#17251C] py-24 text-white md:min-h-[720px]">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src="/export-import.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      {/* Light shading behind the text; the rest of the video stays bright */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />

      <div className="container mx-auto w-full px-[4vw]">
        <div className="max-w-4xl">
          <motion.div {...fadeUp(0.1)}>
            <span className="inline-flex items-center gap-3 rounded-full border border-white/50 bg-black/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#FF8B00]" />
              Reaching 120+ countries
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight drop-shadow-lg sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            India&apos;s Largest
            <span className="mt-2 block text-[#FFAA42]">
              Fruits &amp; Vegetables
            </span>
            Value Chain
          </motion.h1>

          <motion.p
            {...fadeUp(0.35)}
            className="mt-7 max-w-2xl text-base leading-8 text-white drop-shadow-md sm:text-lg"
          >
            Explore our integrated fruits and vegetables value chain, connecting
            fresh produce with opportunities around the world.
          </motion.p>

          <motion.div
            {...fadeUp(0.5)}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              to="/products"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#FF8B00] px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:bg-white hover:text-[#17251C]"
            >
              Explore products
              <FiArrowUpRight className="text-lg transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/70 bg-black/15 px-7 py-3 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-[#17251C]"
            >
              Contact us
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        {...fadeUp(0.8)}
        className="absolute bottom-6 right-[4vw] hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white drop-shadow-md md:flex"
        aria-hidden="true"
      >
        Scroll to explore
        <FiArrowDown className="text-base" />
      </motion.div>
    </section>
  );
};

export default Hero;
