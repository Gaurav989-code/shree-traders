import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

const NotFound = () => {
  const reduceMotion = useReducedMotion();

  return (
    <main className="flex min-h-[65vh] items-center bg-[#FAF9F5] px-[4vw] py-16 text-[#202820]">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.5 }}
        className="container mx-auto max-w-3xl text-center"
      >
        <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C66C00]">
          Error 404
        </span>

        <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
          Page not found.
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#596159]">
          The page you&apos;re looking for may have moved or the address may be
          incorrect. Let&apos;s get you back on track.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF8B00] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#202820] sm:w-auto"
          >
            <FiArrowLeft aria-hidden="true" />
            Back to Home
          </Link>

          <Link
            to="/products"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#202820]/20 px-6 py-3 font-semibold transition-colors hover:border-[#202820] hover:bg-[#202820] hover:text-white sm:w-auto"
          >
            Explore products
            <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </motion.div>
    </main>
  );
};

export default NotFound;
