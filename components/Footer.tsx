"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Facebook, Twitter, Instagram } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Drain Cleaning",
  "Pipe Repair & Replacement",
  "Water Heater Services",
  "Heating System Repair",
  "Fixture Installation",
  "Leak Detection",
  "Slab Leak Repair",
  "Emergency Plumbing",
];

export default function Footer() {
  return (
    <footer className="bg-green-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-extrabold tracking-tight">
              Atlas <span className="text-yellow-400">Plumbing</span>
            </h3>
            <p className="text-green-300 text-sm leading-relaxed">
              Family-owned and operated plumbing and heating services in Dallas,
              TX. Honest work, fair pricing, and quality you can count on.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3 mt-2">
              <a
                href="#"
                className="w-9 h-9 bg-green-900 hover:bg-yellow-500 hover:text-green-950 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-green-900 hover:bg-yellow-500 hover:text-green-950 rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-green-900 hover:bg-yellow-500 hover:text-green-950 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-yellow-400">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-green-300 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-yellow-400">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-green-300 hover:text-white text-sm transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-yellow-400">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-yellow-400 shrink-0 mt-0.5" />
                <p className="text-green-300 text-sm">
                  11311 Harry Hines Blvd ste 505, Dallas, TX 75229
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-yellow-400 shrink-0 mt-0.5" />
                <a
                  href="tel:+19722438051"
                  className="text-green-300 hover:text-white text-sm transition-colors"
                >
                  (972) 243-8051
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={16} className="text-yellow-400 shrink-0 mt-0.5" />
                <p className="text-green-300 text-sm">
                  Monday – Friday: 8:00 AM – 5:00 PM
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="tel:+19722438051"
              className="mt-2 inline-flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-green-950 font-bold px-6 py-3 rounded-full text-sm transition-all"
            >
              <Phone size={15} />
              Call Now
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-green-400 text-xs">
            © {new Date().getFullYear()} Atlas Plumbing & Heating Co. All rights reserved.
          </p>
          <p className="text-green-400 text-xs">
            Serving Dallas, TX · Harry Hines · Uptown · Deep Ellum & Surrounding Areas
          </p>
        </div>
      </div>
    </footer>
  );
}