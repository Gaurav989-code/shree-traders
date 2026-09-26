import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { FiArrowRight, FiArrowUpRight, FiSearch, FiX } from "react-icons/fi";
import { products } from "../data/products";

const categories = [
  "All Products",
  ...new Set(products.map((product) => product.category)),
];

function ProductCard({ product }) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [product.image]);

  const details = Object.entries(product.details || {}).filter(([, value]) =>
    String(value).trim(),
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#202820]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8B00]/35 hover:shadow-[0_16px_35px_rgba(23,37,28,0.09)]">
      <div
        className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br ${product.background}`}
      >
        <span aria-hidden="true" className="text-7xl">
          {product.visual}
        </span>

        {product.image && !imageFailed && (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#C66C00]">
          {product.category}
        </span>

        <h3 className="mt-2 text-xl font-semibold">{product.name}</h3>

        <p className="mt-2 text-sm leading-6 text-[#596159]">
          {product.description}
        </p>

        {details.length > 0 && (
          <dl className="mt-4 space-y-2 border-t border-[#202820]/10 pt-4 text-xs">
            {details.map(([label, value]) => (
              <div key={label} className="flex gap-2">
                <dt className="font-semibold text-[#202820]">{label}:</dt>
                <dd className="text-[#596159]">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        <Link
          to={`/contact?product=${encodeURIComponent(product.name)}`}
          aria-label={`Enquire about ${product.name}`}
          className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#C66C00] transition-colors hover:text-[#202820]"
        >
          Ask availability
          <FiArrowUpRight
            aria-hidden="true"
            className="text-lg transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}

const Product = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const reduceMotion = useReducedMotion();

  const requestedCategory = searchParams.get("category");
  const activeCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : "All Products";

  const setActiveCategory = (category) => {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);

      if (category === "All Products") {
        nextParams.delete("category");
      } else {
        nextParams.set("category", category);
      }

      return nextParams;
    });
  };

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Products" ||
        product.category === activeCategory;

      const searchableText = [
        product.name,
        product.category,
        product.description,
        ...Object.values(product.details || {}),
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && searchableText.includes(query);
    });
  }, [activeCategory, search]);

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("All Products");
  };

  return (
    <main className="bg-[#FAF9F5] text-[#202820]">
      {/* Heading */}
      <section className="bg-[#F4F0E7]">
        <div className="container mx-auto px-[4vw] py-12 md:py-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
              <span className="h-2 w-2 rounded-full bg-[#FF8B00]" />
              Shree Traders
            </span>

            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Explore our <span className="text-[#D87500]">products.</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-[#596159] sm:text-lg">
              Browse produce, farm supplies, and other trading products. Contact
              us with your requirements to check current availability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Catalogue */}
      <section className="container mx-auto px-[4vw] py-12 md:py-16">
        <div className="flex flex-col gap-5 border-b border-[#202820]/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Product categories
            </h2>
            <p className="mt-1 text-sm text-[#596159]">
              Select a category or search by name.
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
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full rounded-full border border-[#202820]/15 bg-white py-3 pl-11 pr-5 text-sm outline-none transition-colors placeholder:text-[#899089] focus:border-[#FF8B00] focus:ring-2 focus:ring-[#FF8B00]/15"
            />
          </div>
        </div>

        <div
          aria-label="Filter products by category"
          className="mt-6 flex gap-2 overflow-x-auto pb-2"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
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
            Showing{" "}
            <span className="font-semibold text-[#202820]">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>

          {(search || activeCategory !== "All Products") && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#C66C00] hover:text-[#202820]"
            >
              <FiX aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[1.5rem] border border-[#202820]/10 bg-white px-6 py-14 text-center">
            <FiSearch
              aria-hidden="true"
              className="mx-auto text-3xl text-[#D87500]"
            />
            <h3 className="mt-4 text-xl font-semibold">No products found</h3>
            <p className="mt-2 text-sm text-[#596159]">
              Try another search or choose a different category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 text-sm font-semibold text-[#C66C00] hover:underline"
            >
              Show all products
            </button>
          </div>
        )}
      </section>

      {/* Enquiry */}
      <section className="bg-[#202820] px-[4vw] py-14 text-white md:py-16">
        <div className="container mx-auto flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFAA42]">
              Looking for something else?
            </span>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Tell us what you need.
            </h2>

            <p className="mt-3 text-base leading-7 text-white/70">
              Product availability can change. Get in touch with your
              requirements and we&apos;ll discuss the options.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#FF8B00] px-6 py-3 text-sm font-semibold transition-colors hover:bg-white hover:text-[#202820]"
          >
            Contact us
            <FiArrowRight
              aria-hidden="true"
              className="text-lg transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Product;
