'use client';

import { motion } from 'motion/react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { Job } from '@/data/jobs';

interface WhoThrivesHereProps {
  job: Job;
}

export default function WhoThrivesHere({ job }: WhoThrivesHereProps) {
  if (!job.idealCandidate) return null;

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
            Is this role for you?
          </h2>
          <p className="text-text-muted text-lg">
            Let&apos;s be honest about who thrives here.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* You'll thrive if */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-brand-muted border border-brand/20 p-6 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand/10 rounded-full flex items-center justify-center">
                <ThumbsUp className="w-5 h-5 text-brand" />
              </div>
              <h3 className="font-semibold text-dark text-lg">You&apos;ll thrive if...</h3>
            </div>
            <ul className="space-y-3">
              {job.idealCandidate.traits.map((trait, index) => (
                <li key={index} className="flex items-start gap-3 text-dark">
                  <span className="text-brand font-bold mt-0.5">+</span>
                  {trait}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* This might not be for you if */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gray-100 border border-gray-200 p-6 rounded-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                <ThumbsDown className="w-5 h-5 text-gray-500" />
              </div>
              <h3 className="font-semibold text-dark text-lg">This might not be for you if...</h3>
            </div>
            <ul className="space-y-3">
              {job.idealCandidate.notRightIf.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-text-muted">
                  <span className="text-gray-500 font-bold mt-0.5">-</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
