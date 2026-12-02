import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FaBarsStaggered } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import Topbar from "./Topbar";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "About", path: "/about" },
  { label: "Farming Guide", path: "/farming-guid" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!navDrawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setNavDrawerOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [navDrawerOpen]);

  const closeDrawer = () => setNavDrawerOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white shadow-xs">
        <Topbar />

        <motion.nav
          aria-label="Main navigation"
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="container mx-auto flex items-center justify-between gap-4 px-[4vw] py-1"
        >
          <Link to="/" onClick={closeDrawer} className="shrink-0">
            <img
              src="/shreeLogo.jpeg"
              alt="Shree Overseas Trade"
              className="h-16 w-auto object-contain sm:h-18"
            />
          </Link>

          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {navItems.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `group relative py-2 text-xs font-semibold uppercase tracking-wide transition-colors duration-300 lg:text-sm ${
                    isActive
                      ? "text-[#C66C00]"
                      : "text-gray-600 hover:text-gray-950"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-0.5 w-full origin-left bg-[#FF8B00] transition-transform duration-300 ease-out ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <motion.div
              whileHover={reduceMotion ? undefined : { scale: 1.04 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              className="hidden sm:block"
            >
              <Link
                to="/contact"
                className="inline-flex rounded-full bg-[#FF8B00] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-gray-950"
              >
                Here to help you
              </Link>
            </motion.div>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={navDrawerOpen}
              aria-controls="mobile-navigation"
              onClick={() => setNavDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-gray-800 transition-colors hover:bg-gray-100 md:hidden"
            >
              <FaBarsStaggered aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {navDrawerOpen && (
          <div id="mobile-navigation" className="fixed inset-0 z-50 md:hidden">
            <motion.button
              type="button"
              aria-label="Close menu"
              onClick={closeDrawer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              className="absolute inset-0 h-full w-full bg-black/50 backdrop-blur-sm"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: reduceMotion ? 0 : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: reduceMotion ? 0 : "-100%" }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-y-0 left-0 flex w-[min(85vw,360px)] flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <Link to="/" onClick={closeDrawer}>
                  <img
                    src="/shreeLogo.jpeg"
                    alt="Shree Overseas Trade"
                    className="h-16 w-auto object-contain"
                  />
                </Link>

                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={closeDrawer}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-gray-100"
                >
                  <IoClose aria-hidden="true" className="h-6 w-6" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-6"
              >
                {navItems.map(({ label, path }, index) => (
                  <motion.div
                    key={path}
                    initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.3,
                      delay: reduceMotion ? 0 : 0.1 + index * 0.05,
                    }}
                  >
                    <NavLink
                      to={path}
                      end={path === "/"}
                      onClick={closeDrawer}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? "bg-orange-50 text-[#C66C00]"
                            : "text-gray-700 hover:bg-gray-50 hover:text-gray-950"
                        }`
                      }
                    >
                      {label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="border-t border-gray-100 p-6">
                <Link
                  to="/contact"
                  onClick={closeDrawer}
                  className="flex w-full items-center justify-center rounded-full bg-[#FF8B00] px-5 py-3 font-semibold text-white transition-colors duration-300 hover:bg-gray-950"
                >
                  Here to help you
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
