import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  FiArrowUpRight,
  FiBookOpen,
  FiMessageCircle,
  FiPackage,
  FiSun,
} from "react-icons/fi";

const features = [
  {
    icon: FiPackage,
    title: "Explore Produce",
    description: "Browse our fruits and vegetables categories.",
    path: "/products",
    linkLabel: "View products",
  },
  {
    icon: FiSun,
    title: "Farm Essentials",
    description: "Discover farm supplies and other trading products.",
    path: "/products",
    linkLabel: "Explore categories",
  },
  {
    icon: FiBookOpen,
    title: "Farming Guide",
    description: "Read practical starting points for crop care.",
    path: "/farming-guid",
    linkLabel: "Read the guide",
  },
  {
    icon: FiMessageCircle,
    title: "Get in Touch",
    description: "Tell us what you need and ask about availability.",
    path: "/contact",
    linkLabel: "Contact us",
  },
];

const FeatureSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="features-heading"
      className="bg-white px-[4vw] py-14 text-[#202820] md:py-16"
    >
      <div className="container mx-auto">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
            <span className="h-2 w-2 rounded-full bg-[#FF8B00]" />
            Find your next step
          </span>

          <h2
            id="features-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Explore Shree Traders.
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#596159] sm:text-base">
            Find products, read farming information, or contact us with your
            requirements.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : index * 0.06,
                }}
                className="group rounded-[1.5rem] border border-[#202820]/10 bg-[#FAF9F5] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8B00]/40 hover:shadow-[0_14px_30px_rgba(23,37,28,0.07)]"
              >
                <Link
                  to={feature.path}
                  className="flex h-full flex-col p-6 focus-visible:rounded-[1.5rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8B00]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF8B00]/15 text-[#C66C00]">
                    <Icon aria-hidden="true" className="text-2xl" />
                  </span>

                  <h3 className="mt-6 text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-6 text-[#596159]">
                    {feature.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C66C00]">
                    {feature.linkLabel}
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="text-lg transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
