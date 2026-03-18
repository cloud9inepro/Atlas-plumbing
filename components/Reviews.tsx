"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
  {
    name: "Chris Herchenrader",
    date: "7 years ago",
    review:
      "Great company! Great service! This is my third time using Atlas Plumbing and I wouldn't trust my plumbing repairs to anyone else.",
    rating: 5,
  },
  {
    name: "Bev Godby",
    date: "6 years ago",
    review:
      "We got the referral for Atlas from our next door neighbors. Sonny Friedman, the owner, came highly recommended and did not disappoint. Exceptional service from start to finish.",
    rating: 5,
  },
  {
    name: "Dallas Homeowner",
    date: "1 year ago",
    review:
      "Quickly assessed the issue and made the necessary repairs and adjustments. Professional, honest, and fairly priced. Will absolutely use again.",
    rating: 5,
  },
  {
    name: "Michael R.",
    date: "2 years ago",
    review:
      "It was a job well done and we are very pleased with the quality of the work. Atlas showed up on time, explained everything clearly, and the pricing was fair.",
    rating: 5,
  },
  {
    name: "Sandra T.",
    date: "2 years ago",
    review:
      "I can't say enough good things about Atlas Plumbing. They were thorough, professional, and genuinely honest about what needed to be done. Highly recommend.",
    rating: 5,
  },
  {
    name: "James O.",
    date: "3 years ago",
    review:
      "Atlas came out same day for an urgent repair. The technician was knowledgeable and got the job done quickly without any unnecessary upselling. Great experience.",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "text-yellow-500" : "text-gray-300"}
          fill={i < rating ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}

const CARDS_PER_PAGE = 3;

export default function Reviews() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(reviews.length / CARDS_PER_PAGE);
  const current = reviews.slice(
    page * CARDS_PER_PAGE,
    page * CARDS_PER_PAGE + CARDS_PER_PAGE
  );

  return (
    <section id="reviews" className="py-20 bg-gray-50">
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
            What Clients Say
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2">
            Customer Reviews
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <StarRating rating={5} />
            <span className="text-gray-700 font-bold text-lg">4.5</span>
            <span className="text-gray-400 text-sm">
              · 210+ reviews on Google
            </span>
          </div>
        </motion.div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {current.map((review, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-4 hover:shadow-md transition-shadow duration-300"
              >
                {/* Quote Icon */}
                <Quote size={24} className="text-green-700 opacity-40" />

                {/* Review Text */}
                <p className="text-gray-600 text-sm leading-relaxed flex-1">
                  &ldquo;{review.review}&rdquo;
                </p>

                {/* Stars */}
                <StarRating rating={review.rating} />

                {/* Reviewer */}
                <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                  <div className="w-9 h-9 rounded-full bg-green-800 flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-gray-900 font-semibold text-sm">
                      {review.name}
                    </p>
                    <p className="text-gray-400 text-xs">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-green-800 hover:text-white hover:border-green-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm text-gray-500">
            {page + 1} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-green-800 hover:text-white hover:border-green-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Google CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-10"
        >
          {/* <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-green-800 text-green-800 hover:bg-green-800 hover:text-white font-bold px-8 py-4 rounded-full transition-all"
          >
            See All 210+ Reviews on Google
          </a> */}
        </motion.div>
      </div>
    </section>
  );
}