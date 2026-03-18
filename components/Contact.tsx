"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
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
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
            Request a Free Estimate
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Fill out the form below or give us a call. We respond promptly and
            always provide honest, upfront pricing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left — Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center gap-4"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle size={32} className="text-green-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Request Received!
                </h3>
                <p className="text-gray-500 text-sm max-w-xs">
                  Thank you for reaching out. A member of the Atlas team will
                  be in touch shortly with your free estimate.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      phone: "",
                      email: "",
                      service: "",
                      message: "",
                    });
                  }}
                  className="text-green-700 text-sm font-semibold hover:underline"
                >
                  Submit another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-green-700 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="(972) 000-0000"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-green-700 transition"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-green-700 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-green-700 transition"
                  >
                    <option value="">Select a service...</option>
                    <option value="drain">Drain Cleaning</option>
                    <option value="pipe">Pipe Repair & Replacement</option>
                    <option value="heater">Water Heater Service</option>
                    <option value="heating">Heating System Repair</option>
                    <option value="fixture">Fixture Installation</option>
                    <option value="leak">Leak Detection</option>
                    <option value="slab">Slab Leak Repair</option>
                    <option value="emergency">Emergency Plumbing</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Describe Your Issue
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="e.g. Water heater not producing hot water..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-green-700 transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-green-800 hover:bg-green-900 text-white font-bold py-4 rounded-xl transition-all hover:scale-[1.02] shadow-lg"
                >
                  <Send size={16} />
                  Send Request
                </button>
              </form>
            )}
          </motion.div>

          {/* Right — Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Call CTA */}
            <div className="bg-green-800 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-2">Prefer to Call?</h3>
              <p className="text-green-100 text-sm mb-6">
                For urgent plumbing or heating issues, call us directly and we
                will dispatch a technician as soon as possible.
              </p>
              <a
                href="tel:+1 440-865-3973"
                className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-green-950 font-bold px-6 py-3 rounded-full transition-all"
              >
                <Phone size={18} />
                 (440) 865-3973
              </a>
            </div>

            {/* Details */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-green-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Location
                  </p>
                  <p className="text-sm text-gray-500">
                    1308 west 40th st, Lorain, OH, United States, 44107
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-green-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Working Hours
                  </p>
                  <p className="text-sm text-gray-500">
                    24/7 Emergency Service Available
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-green-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Phone</p>
                  <a
                    href="tel:+19722438051"
                    className="text-sm text-green-700 hover:underline"
                  >
                     (440) 865-3973
                  </a>
                </div>
              </div>
            </div>

            {/* Trust note */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
              <p className="text-yellow-800 text-sm font-semibold mb-1">
                No obligation. No hidden fees.
              </p>
              <p className="text-yellow-700 text-sm leading-relaxed">
                Every estimate is free and transparent. We will explain exactly
                what needs to be done and why before any work begins.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}