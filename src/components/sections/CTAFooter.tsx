'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function CTAFooter() {
  return (
    <section className="py-24 bg-brand relative overflow-hidden">
      {/* Subtle lighter gradient accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-white/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
        >
          Ready to help students
          <br />
          <span className="text-white/90">unlock their potential?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-white/60 mb-10 max-w-xl mx-auto"
        >
          Join a team that&apos;s changing how students access top universities worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a
            href="#positions"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-brand font-semibold rounded-full hover:bg-gray-100 transition-colors shadow-lg"
          >
            Apply Now
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
