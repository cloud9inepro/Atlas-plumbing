"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Shield, Users, ThumbsUp, ArrowDown } from "lucide-react";

const stats = [
  { icon: <ThumbsUp size={22} className="text-yellow-500" />, value: "210+", label: "Verified Reviews" },
  { icon: <Shield size={22} className="text-yellow-500" />, value: "4.5★", label: "Google Rating" },
  { icon: <Users size={22} className="text-yellow-500" />, value: "Family", label: "Owned & Operated" },
  { icon: <Phone size={22} className="text-yellow-500" />, value: "Same Day", label: "Service Available" },
];

function useCounter(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

export default function Hero() {
  const [startCount, setStartCount] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStartCount(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const reviews = useCounter(210, 2000, startCount);
  const rating = useCounter(45, 2000, startCount);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-green-950 via-green-900 to-green-800 overflow-hidden"
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Decorative circle */}
      <div className="absolute right-0 top-0 w-[600px] h-[600px] rounded-full bg-green-700/20 -translate-y-1/2 translate-x-1/3" />
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] rounded-full bg-yellow-500/10 translate-y-1/2 -translate-x-1/3" />

      {/* Content */}
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-32">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 border border-yellow-500/50 text-yellow-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6"
        >
          <Shield size={14} />
          Family Owned · Licensed & Insured · Dallas, TX
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6"
        >
          Honest Plumbing &<br />
          <span className="text-yellow-400">Heating You Can Trust</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-green-200 max-w-2xl mx-auto mb-10"
        >
          Atlas Plumbing & Heating Co has been serving Dallas homeowners and
          businesses with quality, integrity, and care. No surprises — just
          honest work done right.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="tel:+19722438051"
            className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-green-950 font-bold px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:scale-105"
          >
            <Phone size={20} />
            Call Now — (972) 243-8051
          </a>
          <a
            href="#services"
            className="flex items-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 font-bold px-8 py-4 rounded-full text-lg transition-all"
          >
            View Services
          </a>
        </motion.div>

        {/* Animated Counters */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-2"
            >
              {stat.icon}
              <span className="text-2xl font-extrabold">
                {i === 0
                  ? `${reviews}+`
                  : i === 1
                  ? `${(rating / 10).toFixed(1)}★`
                  : stat.value}
              </span>
              <span className="text-green-300 text-xs text-center">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 flex flex-col items-center gap-2 text-green-300"
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={18} />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80H1440V30C1200 80 960 0 720 30C480 60 240 0 0 30V80Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}