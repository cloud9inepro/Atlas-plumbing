"use client";

import { motion } from "framer-motion";
import { 
  Droplets,
  Wrench,
  Flame,
  ShowerHead,
  AlertTriangle,
  Search,
  Thermometer,
  Gauge
} from "lucide-react";

const services = [
  {
    icon: <Droplets size={32} className="text-green-700" />,
    title: "Drain Cleaning",
    description:
      "Professional drain clearing for kitchens, bathrooms, and main sewer lines. Fast and mess-free.",
  },
  {
    icon: <Wrench size={32} className="text-green-700" />,
    title: "Pipe Repair & Replacement",
    description:
      "Expert diagnosis and repair of burst, leaking, or corroded pipes with long-lasting solutions.",
  },
  {
    icon: <Flame size={32} className="text-green-700" />,
    title: "Water Heater Services",
    description:
      "Installation, repair, and maintenance of gas, electric, and tankless water heaters.",
  },
  {
    icon: <Thermometer size={32} className="text-green-700" />,
    title: "Heating System Repair",
    description:
      "Full heating system diagnostics and repair to keep your home warm and energy-efficient.",
  },
  {
    icon: <ShowerHead size={32} className="text-green-700" />,
    title: "Fixture Installation",
    description:
      "Professional installation of faucets, toilets, showers, and all plumbing fixtures.",
  },
  {
    icon: <Search size={32} className="text-green-700" />,
    title: "Leak Detection",
    description:
      "Advanced tools to accurately locate hidden leaks inside walls, slabs, and floors.",
  },
  {
    icon: <Gauge size={32} className="text-green-700" />,
    title: "Slab Leak Repair",
    description:
      "Specialized repair for slab leaks with minimal disruption to your property.",
  },
  {
    icon: <AlertTriangle size={32} className="text-green-700" />,
    title: "Emergency Plumbing",
    description:
      "Rapid response to urgent plumbing issues. We show up fast to minimize damage.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-yellow-600 font-semibold text-sm uppercase tracking-widest">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
            Our Plumbing & Heating Services
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            From routine maintenance to complex repairs, Atlas delivers quality
            work with honest pricing every time.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-gray-50 hover:bg-green-50 border border-gray-100 hover:border-green-200 rounded-2xl p-6 transition-all duration-300 group"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-green-800 hover:bg-green-900 text-white font-bold px-8 py-4 rounded-full transition-all shadow-lg hover:scale-105"
          >
            Request a Free Estimate
          </a>
        </motion.div>
      </div>
    </section>
  );
}