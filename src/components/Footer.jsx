import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiMessageCircle,
  FiPhone,
} from "react-icons/fi";

const navigation = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Products", path: "/products" },
  { label: "Farming Guide", path: "/farming-guid" },
  { label: "Contact", path: "/contact" },
];

const categories = [
  { label: "Vegetables", path: "/products?category=Vegetables" },
  { label: "Fruits", path: "/products?category=Fruits" },
  { label: "Farm Supplies", path: "/products?category=Farm%20Supplies" },
  {
    label: "Trading Products",
    path: "/products?category=Trading%20Products",
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-[#202820]/10 bg-white text-[#202820]">
      <div className="container mx-auto px-[4vw]">
        {/* Contact invitation */}
        <div className="flex flex-col gap-5 border-b border-[#202820]/10 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B86608]">
              Let&apos;s work together
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Looking for a product?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#596159] sm:text-base">
              Tell us what you need, and ask about availability.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#284636] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#FF8B00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#284636]"
          >
            Contact us
            <FiArrowRight
              aria-hidden="true"
              className="text-lg transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Main footer */}
        <div className="grid gap-9 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr] lg:gap-8 lg:py-12">
          <div className="max-w-xs">
            <Link
              to="/"
              className="inline-block text-2xl font-bold tracking-tight"
            >
              Shree<span className="text-[#B86608]">Traders</span>
            </Link>

            <p className="mt-4 text-sm leading-7 text-[#596159]">
              Explore fruits, vegetables, farm supplies, and trading products.
              Contact us to discuss your requirements.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Explore</h3>

            <ul className="mt-4 space-y-3">
              {navigation.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-sm text-[#596159] transition-colors hover:text-[#B86608]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Products</h3>

            <ul className="mt-4 space-y-3">
              {categories.map(({ label, path }) => (
                <li key={label}>
                  <Link
                    to={path}
                    className="text-sm text-[#596159] transition-colors hover:text-[#B86608]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Get in touch</h3>

            <div className="mt-4 space-y-4">
              <a
                href="tel:+918459296902"
                className="flex items-center gap-3 text-sm text-[#596159] transition-colors hover:text-[#B86608]"
              >
                <FiPhone aria-hidden="true" className="shrink-0 text-lg" />
                +91 8459296902
              </a>

              <a
                href="https://wa.me/918459296902"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#596159] transition-colors hover:text-[#B86608]"
              >
                <FiMessageCircle
                  aria-hidden="true"
                  className="shrink-0 text-lg"
                />
                Chat on WhatsApp
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col gap-2 border-t border-[#202820]/10 py-5 text-xs text-[#697269] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Shree Traders. All rights reserved.
          </p>

          <p>
            Designed and developed by{" "}
            <a
              href="https://gtech-solutions.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#284636] underline-offset-4 transition-colors hover:text-[#B86608] hover:underline"
            >
              GTech Solutions Pvt Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
