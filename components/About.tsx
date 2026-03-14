"use client";

import { motion } from "framer-motion";
import { CheckCircle, MapPin, Phone, Clock, Award, Users, ThumbsUp } from "lucide-react";

const highlights = [
  "Family owned and operated since founding",
  "Licensed and fully insured plumbing professionals",
  "Serving all Dallas neighborhoods and surrounding areas",
  "Transparent pricing with no hidden fees",
  "Same-day service available for urgent issues",
  "Advanced diagnostic tools for accurate repairs",
  "4.5 star rated with over 210 verified reviews",
  "Honest assessments — we only fix what needs fixing",
];

const badges = [
  { icon: <Award size={24} className="text-yellow-600" />, label: "Licensed & Insured" },
  { icon: <Users size={24} className="text-yellow-600" />, label: "Family Owned" },
  { icon: <ThumbsUp size={24} className="text-yellow-600" />, label: "210+ Reviews" },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-yellow-600 font-semibold text-sm uppercase tracking-widest">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-6">
              A Dallas Institution <br />
              <span className="text-green-800">Built on Integrity</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              Atlas Plumbing & Heating Co is a family-owned business that has
              been serving the Dallas community with honest, high-quality
              plumbing and heating services. Founded by Sonny Friedman, Atlas
              has built a reputation for doing the job right the first time —
              every time.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              With over 210 verified Google reviews and a 4.5 star rating, our
              track record speaks for itself. We treat every home like our own
              and every customer like a neighbor — because in Dallas, they often
              are.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 mb-8">
              {badges.map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm"
                >
                  {badge.icon}
                  <span className="text-sm font-semibold text-gray-700">
                    {badge.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Highlights */}
            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3 text-gray-700 text-sm"
                >
                  <CheckCircle
                    size={18}
                    className="text-green-700 mt-0.5 shrink-0"
                  />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right — Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Map Embed */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 h-64 w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3348.1!2d-96.87!3d32.89!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDUzJzI0LjAiTiA5NsKwNTInMTIuMCJX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus&q=11311+Harry+Hines+Blvd+ste+505,+Dallas,+TX+75229"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact Details */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">Address</p>
                  <p className="text-sm text-gray-500">
                    11311 Harry Hines Blvd ste 505, Dallas, TX 75229
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={20} className="text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">Phone</p>
                  <a
                    href="tel:+19722438051"
                    className="text-sm text-green-700 hover:underline"
                  >
                    (972) 243-8051
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-green-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">Hours</p>
                  <p className="text-sm text-gray-500">
                    Monday – Friday: 8:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Quote from review */}
            <div className="bg-green-800 rounded-2xl p-6 text-white">
              <p className="text-green-100 text-sm leading-relaxed italic mb-4">
                &ldquo;Great company, great people, family owned, will use only
                Atlas.&rdquo;
              </p>
              <p className="text-yellow-400 text-xs font-semibold">
                — Verified Google Review
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}