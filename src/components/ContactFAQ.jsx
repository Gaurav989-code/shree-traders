import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FiChevronDown } from "react-icons/fi";

const questions = [
  {
    question: "How do I ask about a product?",
    answer:
      "Open the Products page, choose Ask availability on a product, and fill in your requirements. Your message will open in WhatsApp for you to review and send.",
  },
  {
    question: "Can I ask about a product that is not listed?",
    answer:
      "Yes. Use the contact form to tell us what you are looking for, including any quantity or packaging requirements.",
  },
  {
    question: "Are all listed products currently available?",
    answer:
      "Availability can change. Please contact us to confirm the product and quantity you need.",
  },
  {
    question: "Where can I find farming information?",
    answer:
      "Visit our Farming Guide for general information about soil, crop care, harvesting, and produce handling.",
  },
];

const ContactFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="contact-faq-heading"
      className="bg-[#F4F0E7] px-[4vw] py-14 text-[#202820] md:py-16"
    >
      <div className="container mx-auto grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
            Common questions
          </span>

          <h2
            id="contact-faq-heading"
            className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Good to know.
          </h2>

          <p className="mt-4 max-w-md text-sm leading-7 text-[#596159]">
            Find quick answers about browsing products and getting in touch.
          </p>

          <Link
            to="/farming-guid"
            className="mt-5 inline-flex text-sm font-semibold text-[#C66C00] hover:text-[#202820]"
          >
            Explore the Farming Guide →
          </Link>
        </div>

        <div className="space-y-3">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#202820]/10 bg-white"
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold sm:text-base"
                  >
                    {item.question}
                    <FiChevronDown
                      aria-hidden="true"
                      className={`shrink-0 text-lg transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-[#202820]/10 px-5 py-4 text-sm leading-7 text-[#596159]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactFAQ;
