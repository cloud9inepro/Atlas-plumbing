"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How quickly can Atlas respond to a plumbing emergency?",
    answer:
      "We prioritize emergency calls and aim to respond as quickly as possible. For urgent issues like burst pipes or severe leaks, we dispatch a plumber promptly to minimize damage to your property.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. Atlas Plumbing & Heating Co is fully licensed and insured. You can have complete peace of mind knowing that all work is carried out by qualified professionals who meet Texas state requirements.",
  },
  {
    question: "Do you provide free estimates?",
    answer:
      "Yes, we provide free estimates for most plumbing and heating jobs. We believe in transparent pricing with no hidden fees — you will always know the cost before any work begins.",
  },
  {
    question: "What areas in Dallas do you serve?",
    answer:
      "We serve all of Dallas and the surrounding areas including Uptown, Deep Ellum, Pleasant Grove, Harry Hines corridor, and neighboring communities. If you are unsure whether we cover your area, give us a call.",
  },
  {
    question: "Can you handle both plumbing and heating repairs?",
    answer:
      "Absolutely. Atlas specializes in both plumbing and heating systems. From drain cleaning and pipe repair to water heater installation and heating system diagnostics, we handle it all under one roof.",
  },
  {
    question: "What should I do while waiting for a plumber to arrive?",
    answer:
      "For leaks or burst pipes, locate and shut off your main water valve immediately. For gas-related heating issues, turn off the gas supply and ventilate the area. Avoid using electrical appliances near standing water and call us right away.",
  },
  {
    question: "How do I know if I have a slab leak?",
    answer:
      "Common signs of a slab leak include unexplained increases in your water bill, warm spots on the floor, the sound of running water when all taps are off, or cracks in your walls or flooring. Contact us immediately if you notice any of these signs.",
  },
  {
    question: "Do you offer any warranties on your work?",
    answer:
      "Yes. We stand behind the quality of our work. Atlas offers warranties on both labor and parts for most services. We will discuss warranty details with you before work begins so you know exactly what is covered.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-yellow-600 font-semibold text-sm uppercase tracking-widest">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Everything you need to know about working with Atlas Plumbing &
            Heating Co.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                openIndex === i
                  ? "border-green-700 shadow-sm"
                  : "border-gray-200"
              }`}
            >
              {/* Question */}
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span
                  className={`text-sm font-semibold ${
                    openIndex === i ? "text-green-800" : "text-gray-800"
                  }`}
                >
                  {faq.question}
                </span>
                <span className="shrink-0">
                  {openIndex === i ? (
                    <Minus size={18} className="text-green-700" />
                  ) : (
                    <Plus size={18} className="text-gray-400" />
                  )}
                </span>
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm mb-4">
            Still have questions? We are happy to help.
          </p>
          <a
            href="tel:+19722438051"
            className="inline-flex items-center gap-2 bg-green-800 hover:bg-green-900 text-white font-bold px-8 py-4 rounded-full transition-all shadow-lg hover:scale-105"
          >
            Call Us Directly
          </a>
        </motion.div>
      </div>
    </section>
  );
}