'use client';

import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Job } from '@/data/jobs';

interface JobRequirementsProps {
  job: Job;
}

export default function JobRequirements({ job }: JobRequirementsProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            What we&apos;re looking for
          </h2>
          <p className="text-text-muted text-lg">
            The essentials you need to succeed in this role.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {job.requirements.map((req, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex items-start gap-4 p-5 bg-cream rounded-xl"
            >
              <div className="w-6 h-6 bg-brand-muted rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-4 h-4 text-brand" />
              </div>
              <p className="text-dark">{req}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
