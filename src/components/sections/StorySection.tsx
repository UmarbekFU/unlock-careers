'use client';

import { motion } from 'motion/react';

const universities = [
  'Yale',
  'NYU',
  'UCL',
  'KAIST',
  'Yonsei',
  'Amherst',
];

export default function StorySection() {
  return (
    <section className="py-12 bg-white border-b border-gray-100 overflow-hidden" id="about">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-center mb-8"
      >
        <span className="uppercase tracking-[0.2em] text-xs font-medium text-brand">
          Our mentors from
        </span>
      </motion.p>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

        {/* Scrolling universities */}
        <div className="flex animate-scroll">
          {[...universities, ...universities, ...universities].map((uni, index) => (
            <span
              key={index}
              className="text-xl md:text-2xl font-semibold text-dark/60 whitespace-nowrap px-8"
            >
              {uni}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
