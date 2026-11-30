import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  FiArrowUpRight,
  FiMessageCircle,
  FiPhone,
  FiSend,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import ContactFAQ from "../components/ContactFAQ";
import FromFarmToDelivery from "../components/sections/FromFarmToDelivery";

const WHATSAPP_NUMBER = "918459296902";
const PHONE_NUMBER = "+918459296902";
const EMAIL = "info@shreeoverseastrade.com";

const ADDRESS =
  "Trade Centre, Sangamner, Kasara Dumala, Ahilyanagar - 422605, Maharashtra, India";

const inputClass =
  "w-full rounded-xl border border-[#202820]/15 bg-white px-4 py-3 text-sm text-[#202820] outline-none transition-colors placeholder:text-[#9A9F98] focus:border-[#FF8B00] focus:ring-2 focus:ring-[#FF8B00]/15";

const Contact = () => {
  const [searchParams] = useSearchParams();
  const reduceMotion = useReducedMotion();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    product: searchParams.get("product") || "",
    message: "",
  });

  const [phoneError, setPhoneError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));

    if (name === "phone") setPhoneError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const digits = form.phone.replace(/\D/g, "");

    if (digits.length < 10 || digits.length > 15) {
      setPhoneError("Enter a valid phone number with 10 to 15 digits.");
      return;
    }

    const lines = [
      "Hello Shree Traders,",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Product / enquiry: ${form.product.trim()}`,
      "",
      form.message.trim(),
    ];

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n"),
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="bg-[#FAF9F5] text-[#202820]">
      {/* Introduction */}
      <section className="bg-[#F4F0E7]">
        <div className="container mx-auto px-[4vw] py-12 md:py-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
              <span className="h-2 w-2 rounded-full bg-[#FF8B00]" />
              Contact Shree Traders
            </span>

            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Let's <span className="text-[#D87500]">talk.</span>
            </h1>

            {/* Owner Name */}
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#202820] sm:text-3xl">
              Mr. <span className="text-[#D87500]">Pratik Upadhye</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-[#596159] sm:text-lg">
              Have a product enquiry or looking for something specific? Send us
              your requirements and we'll continue the conversation on WhatsApp.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto grid gap-8 px-[4vw] py-12 md:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        {/* Contact Details */}
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C66C00]">
            Get in touch
          </span>

          <h2 className="mt-4 max-w-md text-3xl font-semibold leading-tight tracking-tight">
            We're here to help with your enquiry.
          </h2>

          <p className="mt-4 max-w-md text-sm leading-7 text-[#596159]">
            Contact us about fruits, vegetables, farm supplies, or other
            products you're looking for. You can call us directly or send a
            WhatsApp message.
          </p>

          <div className="mt-8 space-y-4">
            {/* Phone */}
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="group flex items-center gap-4 rounded-2xl border border-[#202820]/10 bg-white p-5 transition-all hover:border-[#FF8B00]/50 hover:shadow-md"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#D87500]">
                <FiPhone className="text-xl" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-wide text-[#697269]">
                  Call us
                </span>
                <span className="mt-1 block font-semibold">+91 8459296902</span>
              </span>

              <FiArrowUpRight className="text-lg text-[#697269] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-[#202820]/10 bg-white p-5 transition-all hover:border-[#FF8B00]/50 hover:shadow-md"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <FiMessageCircle className="text-xl" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-wide text-[#697269]">
                  WhatsApp
                </span>
                <span className="mt-1 block font-semibold">
                  Start a conversation
                </span>
              </span>

              <FiArrowUpRight className="text-lg text-[#697269] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            {/* Email */}
            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-center gap-4 rounded-2xl border border-[#202820]/10 bg-white p-5 transition-all hover:border-[#FF8B00]/50 hover:shadow-md"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#D87500]">
                <FiMail className="text-xl" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-wide text-[#697269]">
                  Email us
                </span>
                <span className="mt-1 block break-all text-sm font-semibold">
                  {EMAIL}
                </span>
              </span>

              <FiArrowUpRight className="text-lg text-[#697269] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            {/* Address */}
            <div className="flex items-start gap-4 rounded-2xl border border-[#202820]/10 bg-white p-5 transition-all hover:border-[#FF8B00]/50 hover:shadow-md">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#D87500]">
                <FiMapPin className="text-xl" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-wide text-[#697269]">
                  Our location
                </span>
                <span className="mt-1 block text-sm font-semibold leading-6">
                  {ADDRESS}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="rounded-[1.75rem] border border-[#202820]/10 bg-white p-6 shadow-[0_18px_50px_rgba(23,37,28,0.06)] sm:p-8">
          <div className="mb-7">
            <h2 className="text-2xl font-semibold tracking-tight">
              Send an enquiry
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#596159]">
              Fill in the details below. Your message will open in WhatsApp for
              you to review and send.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your name <span className="text-[#D87500]">*</span>
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  maxLength={80}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm font-semibold"
                >
                  Phone number <span className="text-[#D87500]">*</span>
                </label>

                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={
                    phoneError ? "contact-phone-error" : undefined
                  }
                  className={inputClass}
                />

                {phoneError && (
                  <p
                    id="contact-phone-error"
                    role="alert"
                    className="mt-2 text-xs text-red-600"
                  >
                    {phoneError}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-product"
                className="mb-2 block text-sm font-semibold"
              >
                Product or enquiry <span className="text-[#D87500]">*</span>
              </label>

              <input
                id="contact-product"
                name="product"
                type="text"
                value={form.product}
                onChange={handleChange}
                placeholder="For example, tomatoes or farm supplies"
                required
                maxLength={120}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-semibold"
              >
                Your message <span className="text-[#D87500]">*</span>
              </label>

              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us what you need, including quantity or other details if relevant..."
                required
                rows={5}
                maxLength={1500}
                className={`${inputClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#FF8B00] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#202820] sm:w-auto"
            >
              Continue to WhatsApp
              <FiSend className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
        </div>
      </section>

      <ContactFAQ />
      <FromFarmToDelivery />
    </main>
  );
};

export default Contact;
