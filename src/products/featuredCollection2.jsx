import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowRight, FiArrowUpRight, FiCheck } from "react-icons/fi";

const features = [
  {
    id: "products",
    eyebrow: "Explore Shree Traders",
    title: "Products connected to",
    accent: "the farm.",
    description:
      "Explore produce, farm essentials, and other trading categories in one place. Tell us what you're looking for and we can discuss current availability.",
    highlights: [
      "Fruits and vegetables",
      "Farm related products",
      "Trading enquiries",
    ],
    image: "/images/farm-produce.webp",
    imageAlt: "Fresh farm produce",
    fallbackVisuals: ["🥬", "🍊", "🌾"],
    imageBackground: "from-[#D7E9C6] via-[#E9F0D6] to-[#F7E4B6]",
    cardBackground: "bg-[#EEF1E8]",
    imageLabel: "From farm to market",
    primaryLabel: "Explore products",
    primaryPath: "/products",
    secondaryLabel: "Contact us",
    secondaryPath: "/contact",
    reverse: false,
  },
  {
    id: "guide",
    eyebrow: "Farming knowledge",
    title: "Grow with practical",
    accent: "farming guidance.",
    description:
      "Explore simple guides on soil, watering, crop care, harvesting, and handling produce. Find a useful starting point for your next step.",
    highlights: ["Getting started", "Crop care", "Harvest and handling"],
    image: "/images/farming-guide.webp",
    imageAlt: "Farmer working with growing crops",
    fallbackVisuals: ["🌱", "💧", "🌿"],
    imageBackground: "from-[#D4EBD8] via-[#EAF4E4] to-[#DCEACB]",
    cardBackground: "bg-[#F5F0E7]",
    imageLabel: "Learn and grow",
    primaryLabel: "Explore the guide",
    primaryPath: "/farming-guid",
    secondaryLabel: "Ask a question",
    secondaryPath: "/contact",
    reverse: true,
  },
];

const FeatureCard = ({ feature }) => {
  const [imageAvailable, setImageAvailable] = useState(true);
  const reduceMotion = useReducedMotion();

  return (
    <article
      className={`overflow-hidden rounded-[1.75rem] ${feature.cardBackground} lg:grid lg:min-h-[450px] lg:grid-cols-2`}
    >
      {/* Image */}
      <div
        className={`relative h-[280px] overflow-hidden bg-gradient-to-br sm:h-[360px] lg:h-full ${
          feature.imageBackground
        } ${feature.reverse ? "lg:order-2" : ""}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center gap-3 text-6xl sm:text-8xl"
        >
          {feature.fallbackVisuals.map((visual, index) => (
            <span key={index}>{visual}</span>
          ))}
        </div>

        {imageAvailable && (
          <img
            src={feature.image}
            alt={feature.imageAlt}
            loading="lazy"
            onError={() => setImageAvailable(false)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <span className="absolute bottom-5 left-5 rounded-full border border-white/70 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#36523B] backdrop-blur-sm">
          {feature.imageLabel}
        </span>
      </div>

      {/* Content */}
      <div
        className={`flex items-center p-7 sm:p-10 lg:p-12 ${
          feature.reverse ? "lg:order-1" : ""
        }`}
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
            <span className="h-2 w-2 rounded-full bg-[#FF8B00]" />
            {feature.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {feature.title}{" "}
            <span className="text-[#D87500]">{feature.accent}</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-[#596159]">
            {feature.description}
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {feature.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-center gap-2 text-sm font-medium"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#C66C00]">
                  <FiCheck aria-hidden="true" className="text-sm" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              to={feature.primaryPath}
              className="group inline-flex items-center gap-3 rounded-full bg-[#FF8B00] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#202820]"
            >
              {feature.primaryLabel}
              <FiArrowUpRight className="text-lg transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <Link
              to={feature.secondaryPath}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#36523B] hover:text-[#C66C00]"
            >
              {feature.secondaryLabel}
              <FiArrowRight className="text-lg transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </article>
  );
};

const FeaturedCollection2 = () => {
  return (
    <section className="bg-[#FAF9F5] px-[4vw] py-12 text-[#202820] md:py-16">
      <div className="container mx-auto space-y-6">
        {features.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedCollection2;
