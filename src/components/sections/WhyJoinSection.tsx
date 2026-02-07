'use client';

import { motion } from 'motion/react';

export default function WhyJoinSection() {
  return (
    <section className="py-24 bg-white" id="why-join">
      <div className="max-w-4xl mx-auto px-6">
        {/* Lead statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <p className="text-text-muted text-sm uppercase tracking-wide mb-4">Why join us</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark leading-tight">
            Work from anywhere.
            <br />
            <span className="text-text-muted">Set your own hours.</span>
            <br />
            <span className="text-brand">Make a real difference.</span>
          </h2>
        </motion.div>

        {/* Benefits as simple text blocks */}
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="font-semibold text-dark text-lg mb-2">Meaningful work</h3>
            <p className="text-text-muted leading-relaxed">
              Help students achieve their dreams of attending top universities. Every acceptance letter is a story you helped write.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            <h3 className="font-semibold text-dark text-lg mb-2">Elite network</h3>
            <p className="text-text-muted leading-relaxed">
              Work alongside mentors who have successfully navigated admissions to top universities worldwide.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <h3 className="font-semibold text-dark text-lg mb-2">Grow your career</h3>
            <p className="text-text-muted leading-relaxed">
              Gain teaching, consulting, and leadership experience. Build skills that last a lifetime.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <h3 className="font-semibold text-dark text-lg mb-2">Supportive team</h3>
            <p className="text-text-muted leading-relaxed">
              Training, mentorship, and a community that has your back every step of the way.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
