import { motion, useReducedMotion } from "motion/react";
import { FiSearch, FiCheckCircle, FiPackage, FiTruck } from "react-icons/fi";

const steps = [
  {
    number: "01",
    title: "Find the right produce",
    description: "Tell us what you need, and we’ll discuss available options.",
    icon: FiSearch,
  },
  {
    number: "02",
    title: "Review quality",
    description:
      "We discuss product details and requirements before confirming.",
    icon: FiCheckCircle,
  },
  {
    number: "03",
    title: "Prepare the order",
    description: "Products are prepared according to the agreed order details.",
    icon: FiPackage,
  },
  {
    number: "04",
    title: "Arrange delivery",
    description: "We coordinate the next steps to get your order moving.",
    icon: FiTruck,
  },
];

export default function FromFarmToDelivery() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="process-heading"
      className="bg-white px-[4vw] py-16 text-[#202820] md:py-20"
    >
      <div className="container mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B86608]">
            How it works
          </p>

          <h2
            id="process-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            From your enquiry to delivery.
          </h2>

          <p className="mt-3 leading-7 text-[#596159]">
            A straightforward way to find the products you need and discuss your
            order with our team.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : index * 0.08,
                }}
                className="rounded-2xl border border-[#202820]/10 bg-[#FAF9F5] p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E7EFE5] text-[#284636]">
                    <Icon size={22} aria-hidden="true" />
                  </span>

                  <span className="text-sm font-semibold text-[#B86608]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#596159]">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
