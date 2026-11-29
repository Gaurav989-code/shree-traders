import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiGlobe,
  FiPackage,
  FiTruck,
} from "react-icons/fi";

const strengths = [
  {
    icon: FiPackage,
    title: "Product focused",
    description:
      "Explore our range of fruits and vegetables and find products that fit your needs.",
  },
  {
    icon: FiTruck,
    title: "Connected supply",
    description:
      "We focus on the journey from sourcing to delivery, with attention to every step.",
  },
  {
    icon: FiGlobe,
    title: "A wider outlook",
    description:
      "Our work connects Indian produce with customers and opportunities beyond local markets.",
  },
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const About = () => {
  return (
    <main className="overflow-hidden bg-[#FAF9F5] text-[#202820]">
      {/* Introduction */}
      <section className="bg-[#F4F0E7]">
        <div className="container mx-auto grid items-center gap-10 px-[4vw] py-10 md:grid-cols-2 md:gap-12 md:py-14 lg:gap-16 lg:py-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
              <span className="h-2 w-2 rounded-full bg-[#FF8B00]" />
              About Shree Traders
            </span>

            <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Bringing fresh produce and people{" "}
              <span className="text-[#D87500]">closer together.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#596159] sm:text-lg sm:leading-8">
              At Shree Traders, our focus is on fruits and vegetables and the
              connections that bring them from their source to the people who
              need them.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="group inline-flex items-center gap-3 rounded-full bg-[#FF8B00] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#202820]"
              >
                Explore products
                <FiArrowUpRight className="text-lg transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center rounded-full border border-[#202820]/20 px-6 py-3 text-sm font-semibold transition-colors hover:border-[#202820] hover:bg-[#202820] hover:text-white"
              >
                Contact us
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative pb-5">
              <div className="h-[320px] overflow-hidden rounded-[1.75rem] bg-[#D9E1D3] shadow-[0_20px_55px_rgba(23,37,28,0.12)] sm:h-[380px] md:h-[440px] lg:h-[500px]">
                <video
                  src="/export-import.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute bottom-0 left-4 max-w-[230px] rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-0 sm:max-w-[250px]">
                <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-orange-50 text-[#E47C00]">
                  <FiGlobe className="text-lg" />
                </span>
                <p className="text-sm font-semibold leading-5">
                  Rooted in produce. Focused on the connections it creates.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our approach */}
      <section className="container mx-auto grid gap-7 px-[4vw] py-16 md:grid-cols-[0.85fr_1.15fr] md:gap-14 lg:py-20">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
            Our approach
          </span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Good business starts with understanding what matters.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-base leading-8 text-[#596159]">
            Every customer has different requirements. We believe in listening
            first, sharing clear information, and helping people explore the
            right products for their needs.
          </p>

          <div className="mt-6 space-y-4 border-t border-[#202820]/10 pt-6">
            {[
              "A clear focus on fruits and vegetables",
              "Helpful information about our products",
              "Open conversations with customers",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF8B00]/15 text-[#C66C00]">
                  <FiCheck className="text-sm" />
                </span>
                <p className="font-medium">{item}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* What we focus on */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container mx-auto px-[4vw]">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
              What we focus on
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Thoughtful at every step.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#596159]">
              From discovering products to getting in touch, we want your
              experience with Shree Traders to feel straightforward and useful.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {strengths.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <div className="h-full rounded-[1.5rem] border border-[#202820]/10 bg-[#FAF9F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8B00]/40 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF8B00]/15 text-[#D87500]">
                    <Icon className="text-xl" />
                  </span>

                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#596159]">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* Contact */}
      <section className="bg-[#202820] px-[4vw] py-14 text-white lg:py-16">
        <Reveal className="container mx-auto flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFAA42]">
              Let&apos;s connect
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Want to know more about Shree Traders?
            </h2>
            <p className="mt-3 text-base leading-7 text-white/70">
              Tell us what you&apos;re looking for. We&apos;d be glad to hear
              from you.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#FF8B00] px-6 py-3 text-sm font-semibold transition-colors hover:bg-white hover:text-[#202820]"
          >
            Get in touch
            <FiArrowRight className="text-lg transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
};

export default About;
