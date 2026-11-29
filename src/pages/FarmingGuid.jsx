import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiChevronDown,
  FiDroplet,
  FiPackage,
  FiSearch,
  FiShield,
  FiSun,
  FiX,
} from "react-icons/fi";

const guides = [
  {
    id: "soil",
    category: "Getting Started",
    title: "Start with healthy soil",
    summary: "Understand your soil before deciding what to plant or add to it.",
    icon: FiSun,
    steps: [
      "Observe how well water drains and whether the soil becomes compacted.",
      "Use a soil test to understand nutrient levels and pH.",
      "Choose soil improvements based on the test results and your crop.",
      "Review soil conditions again as each growing season changes.",
    ],
  },
  {
    id: "planning",
    category: "Getting Started",
    title: "Plan around your crop",
    summary:
      "Match your crop choice and planting schedule to local conditions.",
    icon: FiSun,
    steps: [
      "Consider your local season, water availability, and growing space.",
      "Select planting material from a reliable source.",
      "Allow suitable spacing so plants have room for airflow and growth.",
      "Keep a record of planting dates and varieties for future planning.",
    ],
  },
  {
    id: "watering",
    category: "Crop Care",
    title: "Water with purpose",
    summary:
      "Check what the crop and soil need instead of following one fixed schedule.",
    icon: FiDroplet,
    steps: [
      "Check soil moisture near the root zone before watering.",
      "Water needs can change with crop stage, rainfall, heat, and soil type.",
      "Look for signs of both water stress and poor drainage.",
      "Inspect irrigation lines regularly for leaks or blocked outlets.",
    ],
  },
  {
    id: "plant-health",
    category: "Crop Care",
    title: "Watch plant health closely",
    summary: "Regular observation can help you spot problems early.",
    icon: FiShield,
    steps: [
      "Walk through the crop regularly and inspect leaves, stems, and fruit.",
      "Note changes in color, growth, or signs of insects and disease.",
      "Identify the cause before choosing a treatment.",
      "For crop protection products, follow the label and seek local expert advice.",
    ],
  },
  {
    id: "harvest",
    category: "Harvest & Handling",
    title: "Handle produce carefully",
    summary:
      "Good handling helps protect the quality of fruits and vegetables.",
    icon: FiPackage,
    steps: [
      "Check the appropriate harvest stage for each crop and its intended use.",
      "Use clean tools and containers during harvesting.",
      "Avoid unnecessary dropping, crushing, or overfilling containers.",
      "Move harvested produce out of direct heat as soon as practical.",
    ],
  },
  {
    id: "storage",
    category: "Harvest & Handling",
    title: "Prepare for storage and transport",
    summary: "Different products need different handling after harvest.",
    icon: FiPackage,
    steps: [
      "Separate visibly damaged produce during sorting.",
      "Use packaging suited to the product and the journey.",
      "Keep containers and storage spaces clean.",
      "Check the specific temperature and ventilation needs of each product.",
    ],
  },
];

const categories = [
  "All Guides",
  "Getting Started",
  "Crop Care",
  "Harvest & Handling",
];

const FarmingGuid = () => {
  const [activeCategory, setActiveCategory] = useState("All Guides");
  const [search, setSearch] = useState("");
  const [openGuide, setOpenGuide] = useState(null);
  const reduceMotion = useReducedMotion();

  const filteredGuides = useMemo(() => {
    const query = search.trim().toLowerCase();

    return guides.filter((guide) => {
      const matchesCategory =
        activeCategory === "All Guides" || guide.category === activeCategory;

      const matchesSearch =
        !query ||
        `${guide.title} ${guide.summary} ${guide.category} ${guide.steps.join(
          " ",
        )}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All Guides");
  };

  return (
    <main className="bg-[#FAF9F5] text-[#202820]">
      {/* Introduction */}
      <section className="bg-[#F4F0E7]">
        <div className="container mx-auto grid items-center gap-8 px-[4vw] py-14 md:grid-cols-[1.3fr_0.7fr] md:py-20">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
              <span className="h-2 w-2 rounded-full bg-[#FF8B00]" />
              Shree Traders Farming Guide
            </span>

            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Grow your knowledge,{" "}
              <span className="text-[#D87500]">one step at a time.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-[#596159] sm:text-lg">
              Explore practical starting points for planting, crop care,
              harvesting, and handling produce.
            </p>
          </motion.div>

          <div className="hidden justify-self-end md:block" aria-hidden="true">
            <div className="flex h-48 w-48 items-center justify-center overflow-hidden rounded-full bg-[#E8EEDC] ring-[18px] ring-white/50 lg:h-56 lg:w-56">
              <img
                src="/images/products/farming.webp"
                alt=""
                className="h-full w-full object-cover object-[35%_center]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="container mx-auto px-[4vw] py-12 md:py-16">
        <div className="flex flex-col gap-6 border-b border-[#202820]/10 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Explore the guides
            </h2>
            <p className="mt-2 text-sm text-[#596159]">
              Choose a topic or search for something specific.
            </p>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <FiSearch
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#697269]"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search farming guides..."
              aria-label="Search farming guides"
              className="w-full rounded-full border border-[#202820]/15 bg-white py-3 pl-11 pr-5 text-sm outline-none transition-colors placeholder:text-[#899089] focus:border-[#FF8B00] focus:ring-2 focus:ring-[#FF8B00]/15"
            />
          </div>
        </div>

        <div
          aria-label="Filter guides by topic"
          className="mt-6 flex gap-2 overflow-x-auto pb-2"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setOpenGuide(null);
                }}
                aria-pressed={isActive}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#202820] text-white"
                    : "border border-[#202820]/10 bg-white text-[#596159] hover:border-[#FF8B00] hover:text-[#202820]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-7 flex items-center justify-between">
          <p aria-live="polite" className="text-sm text-[#596159]">
            {filteredGuides.length}{" "}
            {filteredGuides.length === 1 ? "guide" : "guides"}
          </p>

          {(search || activeCategory !== "All Guides") && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#C66C00] hover:text-[#202820]"
            >
              <FiX />
              Clear filters
            </button>
          )}
        </div>

        {filteredGuides.length > 0 ? (
          <div className="mt-5 grid items-start gap-4 lg:grid-cols-2">
            {filteredGuides.map((guide) => {
              const Icon = guide.icon;
              const isOpen = openGuide === guide.id;

              return (
                <article
                  key={guide.id}
                  className="overflow-hidden rounded-[1.5rem] border border-[#202820]/10 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenGuide(isOpen ? null : guide.id)}
                    aria-expanded={isOpen}
                    aria-controls={`guide-${guide.id}`}
                    className="flex w-full items-start gap-4 p-5 text-left sm:p-6"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF8B00]/15 text-[#C66C00]">
                      <Icon className="text-xl" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#C66C00]">
                        {guide.category}
                      </span>
                      <span className="mt-1 block text-lg font-semibold">
                        {guide.title}
                      </span>
                      <span className="mt-2 block text-sm leading-6 text-[#596159]">
                        {guide.summary}
                      </span>
                    </span>

                    <FiChevronDown
                      aria-hidden="true"
                      className={`mt-2 shrink-0 text-xl text-[#596159] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`guide-${guide.id}`}
                        initial={
                          reduceMotion ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#202820]/10 px-5 py-5 sm:px-6">
                          <h3 className="text-sm font-semibold">
                            Practical steps
                          </h3>
                          <ol className="mt-4 space-y-3">
                            {guide.steps.map((step, index) => (
                              <li
                                key={step}
                                className="flex gap-3 text-sm leading-6 text-[#596159]"
                              >
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F4F0E7] text-xs font-bold text-[#C66C00]">
                                  {index + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 rounded-[1.5rem] border border-[#202820]/10 bg-white px-6 py-14 text-center">
            <FiSearch
              aria-hidden="true"
              className="mx-auto text-3xl text-[#D87500]"
            />
            <h3 className="mt-4 text-xl font-semibold">No guides found</h3>
            <p className="mt-2 text-sm text-[#596159]">
              Try a different search or topic.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 text-sm font-semibold text-[#C66C00] hover:underline"
            >
              Show all guides
            </button>
          </div>
        )}

        <p className="mt-8 rounded-2xl bg-[#EDEFE7] px-5 py-4 text-sm leading-6 text-[#596159]">
          Farming conditions vary by location, season, soil, and crop. For
          specific crop problems or treatment decisions, consult a qualified
          local agricultural adviser.
        </p>
      </section>

      {/* Next steps */}
      <section className="bg-[#202820] px-[4vw] py-14 text-white md:py-16">
        <div className="container mx-auto flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFAA42]">
              Keep exploring
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Looking for products for your farm?
            </h2>
            <p className="mt-3 text-base leading-7 text-white/70">
              Browse our product categories and contact us to check
              availability.
            </p>
          </div>

          <Link
            to="/products"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#FF8B00] px-6 py-3 text-sm font-semibold transition-colors hover:bg-white hover:text-[#202820]"
          >
            Explore products
            <FiArrowUpRight className="text-lg transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default FarmingGuid;
