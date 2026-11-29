import { FaInstagram, FaMeta, FaTwitter } from "react-icons/fa6";

const Topbar = () => {
  return (
    <div className="bg-[#ea2e0e]/90 text-white">
      <div className="container mx-auto grid min-h-9 grid-cols-1 items-center px-[4vw] py-1 md:grid-cols-3 md:gap-4">
        <div
          aria-hidden="true"
          className="hidden items-center gap-4 text-base text-white/85 md:flex"
        >
          <FaMeta />
          <FaInstagram />
          <FaTwitter />
        </div>

        <p className="text-center text-xs font-medium tracking-wide sm:text-sm">
          Worldwide shipping
          <span className="mx-2 text-white/60" aria-hidden="true">
            •
          </span>
          Fast, reliable delivery
        </p>

        <a
          href="tel:+919689839562"
          className="hidden justify-self-end text-sm font-medium transition-colors hover:text-white/75 md:inline"
        >
          +91 8459296902
        </a>
      </div>
    </div>
  );
};

export default Topbar;
