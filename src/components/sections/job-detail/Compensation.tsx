'use client';

import { motion } from 'motion/react';
import { DollarSign, Gift } from 'lucide-react';
import { Job } from '@/data/jobs';

interface CompensationProps {
  job: Job;
}

export default function Compensation({ job }: CompensationProps) {
  if (!job.compensation) return null;

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            Compensation & Perks
          </h2>
          <p className="text-text-muted text-lg">
            What you&apos;ll get when you join the team.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Pay */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-2xl text-center"
          >
            <div className="w-16 h-16 bg-brand-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-8 h-8 text-brand" />
            </div>
            <h3 className="text-2xl font-bold text-dark mb-2">Pay</h3>
            <p className="text-brand font-semibold text-xl">{job.compensation.base}</p>
          </motion.div>

          {/* Perks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white p-8 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-brand-muted rounded-xl flex items-center justify-center">
                <Gift className="w-6 h-6 text-brand" />
              </div>
              <h3 className="font-semibold text-dark text-lg">Perks</h3>
            </div>
            <ul className="space-y-3">
              {job.compensation.perks.map((perk, index) => (
                <li key={index} className="flex items-start gap-2 text-text-muted">
                  <span className="text-brand mt-0.5">•</span>
                  {perk}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
