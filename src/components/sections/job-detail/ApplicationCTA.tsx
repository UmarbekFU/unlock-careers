'use client';

import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Job } from '@/data/jobs';

interface ApplicationCTAProps {
  job: Job;
}

export default function ApplicationCTA({ job }: ApplicationCTAProps) {
  return (
    <section className="py-24 bg-brand">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to apply?
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
            Join our team and help students achieve their dreams. The application takes about 5 minutes.
          </p>

          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-brand px-10 py-5 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            Apply for {job.title}
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12 flex items-center justify-center gap-2 text-white/70"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-sm">
            Questions? Reach out at{' '}
            <a href="mailto:asadbekurakov2023@gmail.com" className="text-white hover:underline font-medium">
              asadbekurakov2023@gmail.com
            </a>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
