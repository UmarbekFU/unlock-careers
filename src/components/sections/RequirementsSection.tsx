'use client';

import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';

const requirements = [
  'Student at a top-20 university in the country of study',
  'You can commit 10+ hours per week',
  'You respond within 24 hours, even on weekends',
];

export default function RequirementsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            Are you a <span className="text-brand">good fit</span>?
          </h2>
          <p className="text-text-muted text-lg mb-12">
            Here&apos;s what we look for in our mentors.
          </p>
        </motion.div>

        <div className="bg-white rounded-3xl p-8 shadow-card mb-8">
          <div className="space-y-5 text-left">
            {requirements.map((req, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-start gap-4"
              >
                <div className="w-7 h-7 bg-brand-muted rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-brand" />
                </div>
                <span className="text-dark text-lg">{req}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a
            href="#positions"
            className="inline-flex items-center gap-2 bg-brand text-white px-8 py-4 rounded-full font-semibold hover:bg-brand-dark transition-all shadow-button"
          >
            Sound like you? Apply now
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
