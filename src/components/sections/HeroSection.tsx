'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="min-h-[90vh] flex items-center bg-cream relative overflow-hidden">
      {/* Subtle warm gradient accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        <div className="text-center">
          {/* Hiring indicator */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-brand-muted rounded-full border border-brand/20"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-text-secondary text-sm font-medium">We&apos;re Hiring</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-6 leading-tight"
          >
            Help students
            <br />
            <span className="text-brand">unlock</span> their future
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Join our team of mentors from top universities worldwide.
            Guide ambitious students on their journey to the best schools.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#positions"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand text-white font-semibold rounded-full hover:bg-brand-dark transition-colors shadow-button"
            >
              View Open Roles
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center px-8 py-4 text-dark font-semibold rounded-full border-2 border-gray-200 hover:border-brand hover:text-brand transition-colors"
            >
              Learn About Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
