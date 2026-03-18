"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, AlertTriangle } from "lucide-react";

const links = ["Services", "About", "Gallery", "Reviews", "FAQ", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress((window.scrollY / totalHeight) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Emergency Banner */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-red-700 text-white text-xs sm:text-sm py-2 px-4 flex items-center justify-center gap-2">
        <AlertTriangle size={14} />
        <span>Plumbing Emergency? Call us now —</span>
        <a href="tel:+14408653973" className="font-bold underline underline-offset-2">
           (440) 865-3973
        </a>
      </div>

      {/* Main Navbar */}
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-8 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        {/* Scroll Progress Bar */}
        <div
          className="absolute bottom-0 left-0 h-0.5 bg-yellow-500 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-green-800 font-extrabold text-xl tracking-tight">
              Atlas <span className="text-yellow-600">Plumbing</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={`text-sm font-medium transition-colors hover:text-green-700 ${
                  scrolled ? "text-gray-700" : "text-white"
                }`}
              >
                {link}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="tel:+19722438051"
            className="hidden md:flex items-center gap-2 bg-green-800 hover:bg-green-900 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all"
          >
            <Phone size={15} />
             (440) 865-3973
          </a>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden ${scrolled ? "text-gray-800" : "text-white"}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white shadow-lg px-4 pb-4"
            >
              {links.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="block w-full text-left py-3 text-gray-700 font-medium border-b border-gray-100 hover:text-green-700 transition-colors"
                >
                  {link}
                </button>
              ))}
              <a
                href="tel:+1 440-865-3973"
                className="mt-4 flex items-center justify-center gap-2 bg-green-800 text-white font-semibold py-3 rounded-full"
              >
                <Phone size={15} />
                Call Now
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}