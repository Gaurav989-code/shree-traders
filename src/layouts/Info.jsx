import { motion, useReducedMotion } from "motion/react";
import {
  FiBookOpen,
  FiCheckCircle,
  FiMessageCircle,
  FiPackage,
  FiPhoneCall,
  FiSearch,
  FiSun,
  FiTruck,
} from "react-icons/fi";

const qualities = [
  {
    icon: FiCheckCircle,
    title: "Quality Focus",
    description: "Attention to product selection",
  },
  {
    icon: FiTruck,
    title: "Supply Coordination",
    description: "Helping products move from source to customer",
  },
  {
    icon: FiPackage,
    title: "Product Variety",
    description: "Produce, farm supplies, and trading goods",
  },
  {
    icon: FiSun,
    title: "Farm Connection",
    description: "Products connected to farming needs",
  },
  {
    icon: FiSearch,
    title: "Easy Discovery",
    description: "Find and explore product categories",
  },
  {
    icon: FiMessageCircle,
    title: "Clear Enquiries",
    description: "Tell us exactly what you are looking for",
  },
  {
    icon: FiBookOpen,
    title: "Farming Knowledge",
    description: "Helpful guides for common farming topics",
  },
  {
    icon: FiPhoneCall,
    title: "Direct Contact",
    description: "Connect with us by phone or WhatsApp",
  },
];

const Info = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Shree Traders qualities"
      className="bg-orange-500/10 px-[4vw] py-14 text-[#202820] md:py-16"
    >
      <div className="container mx-auto grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8 md:gap-y-14">
        {qualities.map(({ icon: Icon, title, description }, index) => (
          <motion.div
            key={title}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              delay: reduceMotion ? 0 : (index % 4) * 0.06,
            }}
            className="flex flex-col items-center text-center"
          >
            <Icon aria-hidden="true" className="h-9 w-9 text-[#202820]" />

            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide sm:text-base">
              {title}
            </h3>

            <p className="mt-2 max-w-[230px] text-xs leading-5 text-[#596159] sm:text-sm sm:leading-6">
              {description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Info;
