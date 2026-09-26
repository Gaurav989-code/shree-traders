import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { featuredProducts } from "../data/products";

const AUTO_SPEED = 38; // Pixels per second
const BUTTON_DURATION = 450; // Milliseconds

function ProductImage({ product }) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [product.image]);

  return (
    <div
      className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${product.background} sm:h-48`}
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
  );
}

const NewArrivals = () => {
  const sectionRef = useRef(null);
  const firstGroupRef = useRef(null);
  const groupWidthRef = useRef(0);
  const hoverPausedRef = useRef(false);
  const focusPausedRef = useRef(false);
  const buttonAnimationRef = useRef(null);

  const x = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { margin: "100px" });

  useEffect(() => {
    if (reduceMotion) return;

    const firstGroup = firstGroupRef.current;
    if (!firstGroup) return;

    const updateWidth = () => {
      groupWidthRef.current = firstGroup.offsetWidth;
      x.set(0);
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(firstGroup);

    return () => observer.disconnect();
  }, [reduceMotion, x]);

  const moveTrack = (distance) => {
    const width = groupWidthRef.current;
    if (!width) return;

    let next = x.get() + distance;

    while (next < -width) next += width;
    while (next >= 0) next -= width;

    x.set(next);
  };

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !isInView || document.hidden) return;

    const buttonAnimation = buttonAnimationRef.current;

    if (buttonAnimation) {
      buttonAnimation.elapsed = Math.min(
        buttonAnimation.elapsed + delta,
        BUTTON_DURATION,
      );

      const progress = buttonAnimation.elapsed / BUTTON_DURATION;
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const distanceNow = buttonAnimation.distance * easedProgress;

      moveTrack(distanceNow - buttonAnimation.distanceApplied);
      buttonAnimation.distanceApplied = distanceNow;

      if (progress >= 1) {
        buttonAnimationRef.current = null;
      }

      return;
    }

    if (!hoverPausedRef.current && !focusPausedRef.current) {
      moveTrack((-AUTO_SPEED * Math.min(delta, 64)) / 1000);
    }
  });

  const scrollByCard = (direction) => {
    const firstCard = firstGroupRef.current?.querySelector("article");
    const cardWidth = firstCard?.offsetWidth || 300;
    const distance = (cardWidth + 16) * direction;

    if (reduceMotion) {
      sectionRef.current?.querySelector("[data-static-track]")?.scrollBy({
        left: -distance,
        behavior: "auto",
      });
      return;
    }

    buttonAnimationRef.current = {
      distance,
      distanceApplied: 0,
      elapsed: 0,
    };
  };

  const renderProducts = (duplicate = false) =>
    featuredProducts.map((product) => (
      <article
        key={product.id}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" || event.pointerType === "pen") {
            hoverPausedRef.current = true;
          }
        }}
        onPointerLeave={() => {
          hoverPausedRef.current = false;
        }}
        className="group w-[260px] shrink-0 overflow-hidden rounded-[1.5rem] border border-[#202820]/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-[0_14px_32px_rgba(23,37,28,0.1)] sm:w-[300px]"
      >
        <ProductImage product={product} />

        <div className="p-5">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#C66C00]">
            {product.category}
          </span>

          <h3 className="mt-2 text-xl font-semibold">{product.name}</h3>

          <Link
            to={`/contact?product=${encodeURIComponent(product.name)}`}
            tabIndex={duplicate ? -1 : undefined}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C66C00] transition-colors hover:text-[#202820]"
          >
            Ask availability
            <FiArrowUpRight aria-hidden="true" className="text-lg" />
          </Link>
        </div>
      </article>
    ));

  if (featuredProducts.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="new-arrivals-heading"
      className="overflow-hidden bg-white py-12 text-[#202820] md:py-16"
    >
      <div className="container mx-auto px-[4vw]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
              <span className="h-2 w-2 rounded-full bg-[#FF8B00]" />
              Featured products
            </span>

            <h2
              id="new-arrivals-heading"
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Products worth exploring.
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#596159] sm:text-base">
              Discover products from Shree Traders and enquire about what you
              need.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll products left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#202820]/15 bg-white transition-colors hover:border-[#FF8B00] hover:text-[#C66C00]"
            >
              <FiChevronLeft className="text-xl" />
            </button>

            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll products right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#202820]/15 bg-white transition-colors hover:border-[#FF8B00] hover:text-[#C66C00]"
            >
              <FiChevronRight className="text-xl" />
            </button>
          </div>
        </div>
      </div>

      <div
        onFocusCapture={() => {
          focusPausedRef.current = true;
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            focusPausedRef.current = false;
          }
        }}
        className="mt-7"
      >
        {reduceMotion ? (
          <div
            data-static-track
            className="flex gap-4 overflow-x-auto px-[4vw] pb-4"
          >
            {renderProducts()}
          </div>
        ) : (
          <div className="overflow-hidden px-[4vw]">
            <motion.div style={{ x }} className="flex w-max">
              <div ref={firstGroupRef} className="flex shrink-0 gap-4 pr-4">
                {renderProducts()}
              </div>

              <div aria-hidden="true" className="flex shrink-0 gap-4 pr-4">
                {renderProducts(true)}
              </div>
            </motion.div>
          </div>
        )}
      </div>

      <div className="container mx-auto px-[4vw]">
        <Link
          to="/products"
          className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C66C00] hover:text-[#202820]"
        >
          View all products
          <FiArrowRight className="text-lg transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
};

export default NewArrivals;
