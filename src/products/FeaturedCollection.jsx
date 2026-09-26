import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { products } from "../data/products";

const categoryContent = {
  Vegetables: {
    title: "Fresh Vegetables",
    description: "Explore vegetables for everyday and business needs.",
    background: "from-[#E5F0DD] via-[#F0F4E8] to-[#DCEACD]",
  },
  Fruits: {
    title: "Fresh Fruits",
    description: "Discover fruit options and enquire about availability.",
    background: "from-[#FFF0D8] via-[#FFF5E9] to-[#FADDB8]",
  },
  "Farm Supplies": {
    title: "Farm Supplies",
    description: "Find products related to planting and farm work.",
    background: "from-[#E0EEE4] via-[#EDF5EA] to-[#CFE6D2]",
  },
  "Trading Products": {
    title: "Trading Products",
    description: "Browse grains, packaging, and other trading categories.",
    background: "from-[#F1E7D2] via-[#F8F1E4] to-[#E8D9B8]",
  },
};

const collections = [
  ...new Set(products.map((product) => product.category)),
].map((category) => {
  const categoryProducts = products.filter(
    (product) => product.category === category,
  );

  return {
    category,
    title: categoryContent[category]?.title || category,
    description:
      categoryContent[category]?.description ||
      `Explore products in ${category}.`,
    background:
      categoryContent[category]?.background || "from-stone-50 to-amber-100",
    product: categoryProducts[0],
    count: categoryProducts.length,
  };
});

function CollectionCard({ collection, index, reduceMotion }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { product } = collection;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : index * 0.06,
      }}
      className="group overflow-hidden rounded-[1.5rem] border border-[#202820]/10 bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(23,37,28,0.1)]"
    >
      <Link
        to={`/products?category=${encodeURIComponent(collection.category)}`}
        aria-label={`Explore ${collection.category}`}
        className="block h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8B00]"
      >
        <div
          className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${collection.background} sm:h-48`}
        >
          <span aria-hidden="true" className="text-7xl">
            {product.visual}
          </span>

          {product.image && !imageFailed && (
            <img
              src={product.image}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}

          <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#202820] transition-colors group-hover:bg-[#202820] group-hover:text-white">
            <FiArrowUpRight aria-hidden="true" className="text-lg" />
          </span>
        </div>

        <div className="p-5">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#C66C00]">
            {collection.count} {collection.count === 1 ? "product" : "products"}
          </span>

          <h3 className="mt-2 text-xl font-semibold">{collection.title}</h3>

          <p className="mt-2 text-sm leading-6 text-[#596159]">
            {collection.description}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}

const FeaturedCollection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="featured-collections-heading"
      className="bg-[#FAF9F5] px-[4vw] py-14 text-[#202820] md:py-16"
    >
      <div className="container mx-auto">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
              <span className="h-2 w-2 rounded-full bg-[#FF8B00]" />
              Product categories
            </span>

            <h2
              id="featured-collections-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
            >
              Explore what we trade.
            </h2>

            <p className="mt-3 text-base leading-7 text-[#596159]">
              Browse produce, farm related products, and other trading
              categories.
            </p>
          </div>

          <Link
            to="/products"
            className="group inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-[#C66C00] hover:text-[#202820]"
          >
            View all products
            <FiArrowRight className="text-lg transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((collection, index) => (
            <CollectionCard
              key={collection.category}
              collection={collection}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
