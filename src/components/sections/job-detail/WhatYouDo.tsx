'use client';

import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { Job } from '@/data/jobs';

interface WhatYouDoProps {
  job: Job;
}

export default function WhatYouDo({ job }: WhatYouDoProps) {
  if (!job.responsibilities) return null;

  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            What you&apos;ll <span className="text-brand">do</span>
          </h2>
          <p className="text-text-muted text-lg">
            {job.fullDescription}
          </p>
        </motion.div>

        <div className="space-y-4">
          {job.responsibilities.map((responsibility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex items-start gap-4 bg-white p-5 rounded-xl shadow-soft"
            >
              <div className="w-6 h-6 bg-brand-muted rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4 text-brand" />
              </div>
              <p className="text-dark">{responsibility}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
